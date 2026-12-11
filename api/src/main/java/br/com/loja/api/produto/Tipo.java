package br.com.loja.api.produto;

/** O que o produto é, para separar no painel. Cada tipo entra numa categoria da loja, que é mais ampla. */
public enum Tipo {

	LUVA(Categoria.LUVAS),
	CAMISA(Categoria.ROUPAS),
	CAMISETA(Categoria.ROUPAS),
	CALCA(Categoria.ROUPAS),
	SHORT(Categoria.ROUPAS),
	CASACO(Categoria.ROUPAS),
	OUTRA_ROUPA(Categoria.ROUPAS),
	BOLA(Categoria.ACESSORIOS),
	BOLSA(Categoria.ACESSORIOS),
	MEIA(Categoria.ACESSORIOS),
	OUTRO_ACESSORIO(Categoria.ACESSORIOS);

	private final Categoria categoria;

	Tipo(Categoria categoria) {
		this.categoria = categoria;
	}

	public Categoria categoria() {
		return categoria;
	}
}
