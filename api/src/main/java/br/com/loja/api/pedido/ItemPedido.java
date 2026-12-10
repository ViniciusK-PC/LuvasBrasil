package br.com.loja.api.pedido;

import br.com.loja.api.produto.Variacao;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class ItemPedido {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "pedido_id")
	private Pedido pedido;

	/** Fica nulo se o tamanho for apagado depois da compra. */
	private Long variacaoId;

	private String produtoNome;
	private String tamanho;
	private int quantidade;
	private int precoUnitarioCentavos;

	protected ItemPedido() {
	}

	ItemPedido(Pedido pedido, Variacao variacao, int quantidade) {
		this.pedido = pedido;
		this.variacaoId = variacao.getId();
		this.produtoNome = variacao.getProduto().getNome();
		this.tamanho = variacao.getTamanho();
		this.quantidade = quantidade;
		this.precoUnitarioCentavos = variacao.getProduto().precoDeVenda();
	}

	Long getVariacaoId() {
		return variacaoId;
	}

	String getProdutoNome() {
		return produtoNome;
	}

	String getTamanho() {
		return tamanho;
	}

	int getQuantidade() {
		return quantidade;
	}

	int getPrecoUnitarioCentavos() {
		return precoUnitarioCentavos;
	}

	int subtotal() {
		return precoUnitarioCentavos * quantidade;
	}
}
