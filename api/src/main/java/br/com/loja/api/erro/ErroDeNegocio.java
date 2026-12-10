package br.com.loja.api.erro;

import java.util.Map;

import org.springframework.http.HttpStatus;

/** Erro com mensagem pronta para mostrar a quem está usando a loja. */
public class ErroDeNegocio extends RuntimeException {

	private final HttpStatus status;
	private final Map<String, String> erros;

	private ErroDeNegocio(HttpStatus status, String mensagem, Map<String, String> erros) {
		super(mensagem);
		this.status = status;
		this.erros = erros;
	}

	public static ErroDeNegocio naoEncontrado(String mensagem) {
		return new ErroDeNegocio(HttpStatus.NOT_FOUND, mensagem, Map.of());
	}

	public static ErroDeNegocio conflito(String mensagem) {
		return new ErroDeNegocio(HttpStatus.CONFLICT, mensagem, Map.of());
	}

	public static ErroDeNegocio naoAutorizado(String mensagem) {
		return new ErroDeNegocio(HttpStatus.UNAUTHORIZED, mensagem, Map.of());
	}

	public static ErroDeNegocio campo(String campo, String mensagem) {
		return new ErroDeNegocio(HttpStatus.BAD_REQUEST, mensagem, Map.of(campo, mensagem));
	}

	public HttpStatus status() {
		return status;
	}

	public Map<String, String> erros() {
		return erros;
	}
}
