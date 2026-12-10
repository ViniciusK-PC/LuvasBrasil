package br.com.loja.api.produto;

import java.util.Comparator;
import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

/** Um tamanho do produto, com estoque próprio. */
@Entity
public class Variacao {

	private static final List<String> LETRAS = List.of("PP", "P", "M", "G", "GG", "XG", "XGG");

	/** Números em ordem crescente (8, 8.5, 10); depois as letras, de PP a XGG; o resto no fim. */
	public static final Comparator<String> ORDEM_DE_TAMANHO = Comparator
			.comparingDouble(Variacao::valorNumerico)
			.thenComparing(Comparator.naturalOrder());

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "produto_id")
	private Produto produto;

	private String tamanho;
	private int estoque;

	protected Variacao() {
	}

	Variacao(Produto produto, String tamanho, int estoque) {
		this.produto = produto;
		this.tamanho = tamanho;
		this.estoque = estoque;
	}

	private static double valorNumerico(String tamanho) {
		try {
			return Double.parseDouble(tamanho.replace(',', '.'));
		} catch (NumberFormatException e) {
			int letra = LETRAS.indexOf(tamanho);
			return letra < 0 ? Double.MAX_VALUE : 1_000_000 + letra;
		}
	}

	public Long getId() {
		return id;
	}

	public Produto getProduto() {
		return produto;
	}

	public String getTamanho() {
		return tamanho;
	}

	public int getEstoque() {
		return estoque;
	}

	void setEstoque(int estoque) {
		this.estoque = estoque;
	}
}
