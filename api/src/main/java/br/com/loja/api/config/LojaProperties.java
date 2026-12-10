package br.com.loja.api.config;

import java.nio.file.Path;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties("loja")
public record LojaProperties(
		@NotNull @Valid Admin admin,
		@NotNull @Valid Jwt jwt,
		@NotNull Path uploads,
		boolean aceitaFotos,
		boolean dadosDemo) {

	public record Admin(@NotBlank String email, @NotBlank String senha) {
	}

	public record Jwt(@Size(min = 32) String segredo) {
	}
}
