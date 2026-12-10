package br.com.loja.api.produto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProdutoRequest(
		@NotBlank(message = "Informe o nome") @Size(max = 120, message = "Use até 120 caracteres") String nome,
		@NotBlank(message = "Informe a marca") @Size(max = 60, message = "Use até 60 caracteres") String marca,
		@Size(max = 60, message = "Use até 60 caracteres") String modelo,
		@Size(max = 4000, message = "Use até 4000 caracteres") String descricao,
		@NotNull(message = "Escolha a categoria") Categoria categoria,
		Linha linha,
		Corte corte,
		@Size(max = 120, message = "Use até 120 caracteres") String palma,
		boolean protecaoDedos,
		@NotNull(message = "Informe o preço") @Min(value = 1, message = "Informe o preço") @Max(value = 10_000_000, message = "Preço alto demais") Integer precoCentavos,
		@Min(value = 1, message = "Informe um preço maior que zero") Integer precoPromocionalCentavos,
		@NotNull(message = "Escolha a cor") @Pattern(regexp = "#[0-9a-fA-F]{6}", message = "Cor inválida") String corPrimaria,
		@NotNull(message = "Escolha a cor") @Pattern(regexp = "#[0-9a-fA-F]{6}", message = "Cor inválida") String corSecundaria,
		boolean destaque,
		boolean ativo,
		@NotNull List<@Valid VariacaoRequest> variacoes) {
}
