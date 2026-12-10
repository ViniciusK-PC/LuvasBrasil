package br.com.loja.api.pedido;

import java.util.List;

import br.com.loja.api.erro.ErroDeNegocio;
import br.com.loja.api.pedido.PedidoResponses.ItemCarrinho;
import br.com.loja.api.pedido.PedidoResponses.Publico;
import br.com.loja.api.produto.VariacaoRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@Transactional
class PedidoController {

	record CarrinhoRequest(@NotNull @Size(max = 50) List<Long> variacaoIds) {
	}

	private final PedidoService service;
	private final PedidoRepository pedidos;
	private final VariacaoRepository variacoes;

	PedidoController(PedidoService service, PedidoRepository pedidos, VariacaoRepository variacoes) {
		this.service = service;
		this.pedidos = pedidos;
		this.variacoes = variacoes;
	}

	/** Preço, nome e estoque atuais dos itens do carrinho. O que saiu do catálogo não volta na lista. */
	@PostMapping("/carrinho")
	@Transactional(readOnly = true)
	List<ItemCarrinho> carrinho(@Valid @RequestBody CarrinhoRequest dados) {
		return variacoes.vendaveis(dados.variacaoIds()).stream().map(ItemCarrinho::de).toList();
	}

	@PostMapping("/pedidos")
	@ResponseStatus(HttpStatus.CREATED)
	Publico criar(@Valid @RequestBody PedidoRequest dados) {
		return Publico.de(service.criar(dados));
	}

	@GetMapping("/pedidos/{codigo}")
	@Transactional(readOnly = true)
	Publico acompanhar(@PathVariable String codigo) {
		return pedidos.findByCodigo(codigo).map(Publico::de)
				.orElseThrow(() -> ErroDeNegocio.naoEncontrado("Pedido não encontrado."));
	}
}
