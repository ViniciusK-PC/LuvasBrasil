package br.com.loja.api.produto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record VariacaoRequest(
		@NotBlank(message = "Informe o tamanho") @Size(max = 5, message = "Use até 5 caracteres") String tamanho,
		@Min(value = 0, message = "O estoque não pode ser negativo") @Max(value = 9999, message = "Estoque alto demais") int estoque) {

	String tamanhoNormalizado() {
		return tamanho.strip().toUpperCase().replace(',', '.');
	}
}
