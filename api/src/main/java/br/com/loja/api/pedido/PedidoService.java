package br.com.loja.api.pedido;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import br.com.loja.api.erro.ErroDeNegocio;
import br.com.loja.api.produto.Variacao;
import br.com.loja.api.produto.VariacaoRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
class PedidoService {

	private final PedidoRepository pedidos;
	private final VariacaoRepository variacoes;

	PedidoService(PedidoRepository pedidos, VariacaoRepository variacoes) {
		this.pedidos = pedidos;
		this.variacoes = variacoes;
	}

	/** Preço e estoque vêm sempre do banco; do navegador só aceitamos o quê e quanto. */
	Pedido criar(PedidoRequest dados) {
		Map<Long, Integer> quantidades = new LinkedHashMap<>();
		dados.itens().forEach(i -> quantidades.merge(i.variacaoId(), i.quantidade(), Integer::sum));

		Map<Long, Variacao> vendaveis = variacoes.vendaveis(quantidades.keySet()).stream()
				.collect(Collectors.toMap(Variacao::getId, Function.identity()));

		Pedido pedido = new Pedido(dados);
		quantidades.forEach((id, quantidade) -> {
			Variacao variacao = vendaveis.get(id);
			if (variacao == null) {
				throw ErroDeNegocio.conflito("Um dos produtos saiu do catálogo. Confira o carrinho.");
			}
			pedido.adicionar(variacao, quantidade);
		});

		if (pedido.getTotalCentavos() != dados.totalEsperadoCentavos()) {
			throw ErroDeNegocio.conflito("O preço de um produto mudou. Confira o carrinho antes de finalizar.");
		}

		quantidades.forEach((id, quantidade) -> {
			if (variacoes.baixarEstoque(id, quantidade) == 0) {
				Variacao v = vendaveis.get(id);
				throw ErroDeNegocio.conflito("Não há estoque suficiente de %s no tamanho %s."
						.formatted(v.getProduto().getNome(), v.getTamanho()));
			}
		});
		return pedidos.save(pedido);
	}

	Pedido mudarStatus(Long id, StatusPedido novo) {
		Pedido pedido = buscar(id);
		if (pedido.getStatus() == novo) {
			return pedido;
		}
		if (pedido.getStatus() == StatusPedido.CANCELADO) {
			throw ErroDeNegocio.conflito("Pedido cancelado não pode ser reaberto: o estoque já foi devolvido.");
		}
		pedido.setStatus(novo);
		if (novo == StatusPedido.CANCELADO) {
			pedido.getItens().stream().filter(i -> i.getVariacaoId() != null)
					.forEach(i -> variacoes.devolverEstoque(i.getVariacaoId(), i.getQuantidade()));
		}
		return pedido;
	}

	@Transactional(readOnly = true)
	Pedido buscar(Long id) {
		return pedidos.findById(id).orElseThrow(() -> ErroDeNegocio.naoEncontrado("Pedido não encontrado."));
	}

	@Transactional(readOnly = true)
	List<Pedido> listar(StatusPedido status) {
		return status == null ? pedidos.findTop200ByOrderByIdDesc() : pedidos.findTop200ByStatusOrderByIdDesc(status);
	}
}
