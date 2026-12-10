package br.com.loja.api.produto;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Imagem {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "produto_id")
	private Produto produto;

	private String arquivo;
	private int ordem;

	protected Imagem() {
	}

	Imagem(Produto produto, String arquivo, int ordem) {
		this.produto = produto;
		this.arquivo = arquivo;
		this.ordem = ordem;
	}

	public Long getId() {
		return id;
	}

	public String getArquivo() {
		return arquivo;
	}

	public String getUrl() {
		return "/uploads/" + arquivo;
	}

	int getOrdem() {
		return ordem;
	}

	void setOrdem(int ordem) {
		this.ordem = ordem;
	}
}
