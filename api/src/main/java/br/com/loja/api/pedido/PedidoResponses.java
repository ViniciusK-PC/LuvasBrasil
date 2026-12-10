package br.com.loja.api.pedido;

import java.time.Instant;
import java.util.List;

import br.com.loja.api.produto.Categoria;
import br.com.loja.api.produto.Produto;
import br.com.loja.api.produto.Variacao;

/** Formatos de resposta da API de pedidos e carrinho. */
final class PedidoResponses {

	private PedidoResponses() {
	}

	record Item(String produtoNome, String tamanho, int quantidade, int precoUnitarioCentavos) {

		static Item de(ItemPedido i) {
			return new Item(i.getProdutoNome(), i.getTamanho(), i.getQuantidade(), i.getPrecoUnitarioCentavos());
		}
	}

	/** Versão pública: sem nenhum dado pessoal, porque quem tiver o link consegue abrir. */
	record Publico(Long numero, String codigo, StatusPedido status, int totalCentavos, Instant criadoEm,
			List<Item> itens) {

		static Publico de(Pedido p) {
			return new Publico(p.getId(), p.getCodigo(), p.getStatus(), p.getTotalCentavos(), p.getCriadoEm(),
					p.getItens().stream().map(Item::de).toList());
		}
	}

	record Linha(Long numero, StatusPedido status, String clienteNome, int totalCentavos, Instant criadoEm) {

		static Linha de(Pedido p) {
			return new Linha(p.getId(), p.getStatus(), p.getClienteNome(), p.getTotalCentavos(), p.getCriadoEm());
		}
	}

	record Admin(Long numero, StatusPedido status, int totalCentavos, Instant criadoEm, String clienteNome,
			String clienteEmail, String clienteTelefone, String cep, String rua, String numeroEndereco,
			String complemento, String bairro, String cidade, String uf, List<Item> itens) {

		static Admin de(Pedido p) {
			return new Admin(p.getId(), p.getStatus(), p.getTotalCentavos(), p.getCriadoEm(), p.getClienteNome(),
					p.getClienteEmail(), p.getClienteTelefone(), p.getCep(), p.getRua(), p.getNumero(),
					p.getComplemento(), p.getBairro(), p.getCidade(), p.getUf(),
					p.getItens().stream().map(Item::de).toList());
		}
	}

	record ItemCarrinho(Long variacaoId, String nome, String slug, Categoria categoria, String tamanho, int precoCentavos,
			int estoque, String imagem, String corPrimaria, String corSecundaria) {

		static ItemCarrinho de(Variacao v) {
			Produto p = v.getProduto();
			return new ItemCarrinho(v.getId(), p.getNome(), p.getSlug(), p.getCategoria(), v.getTamanho(),
					p.precoDeVenda(), v.getEstoque(), p.capa(), p.getCorPrimaria(), p.getCorSecundaria());
		}
	}
}
