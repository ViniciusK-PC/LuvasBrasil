package br.com.loja.api.produto;

/** Nome da cor principal da luva, para o filtro do catálogo. A ordem daqui é a ordem na loja. */
public enum Cor {
	PRETO, BRANCO, CINZA, AZUL, VERDE, NEON, AMARELO, LARANJA, VERMELHO, ROSA, ROXO;

	/** Descobre o nome a partir do código escolhido no painel, como #ffe14a. */
	static Cor de(String codigo) {
		double r = Integer.parseInt(codigo.substring(1, 3), 16) / 255.0;
		double g = Integer.parseInt(codigo.substring(3, 5), 16) / 255.0;
		double b = Integer.parseInt(codigo.substring(5, 7), 16) / 255.0;
		double maior = Math.max(r, Math.max(g, b));
		double menor = Math.min(r, Math.min(g, b));
		double diferenca = maior - menor;
		double luz = (maior + menor) / 2;
		double saturacao = diferenca == 0 ? 0 : diferenca / (1 - Math.abs(2 * luz - 1));

		if (luz < 0.16) {
			return PRETO;
		}
		if (luz > 0.93 || (saturacao < 0.15 && luz > 0.75)) {
			return BRANCO;
		}
		if (saturacao < 0.15) {
			return luz < 0.25 ? PRETO : CINZA;
		}

		double matiz;
		if (maior == r) {
			matiz = 60 * ((g - b) / diferenca);
		} else if (maior == g) {
			matiz = 60 * ((b - r) / diferenca + 2);
		} else {
			matiz = 60 * ((r - g) / diferenca + 4);
		}
		matiz = (matiz + 360) % 360;

		if (matiz < 15 || matiz >= 345) {
			return luz > 0.72 ? ROSA : VERMELHO;
		}
		if (matiz < 42) {
			return LARANJA;
		}
		if (matiz < 62) {
			return AMARELO;
		}
		if (matiz < 95 && saturacao > 0.7) {
			return NEON;
		}
		if (matiz < 170) {
			return VERDE;
		}
		if (matiz < 255) {
			return AZUL;
		}
		return matiz < 292 ? ROXO : ROSA;
	}
}
