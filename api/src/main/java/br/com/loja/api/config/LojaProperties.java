package br.com.loja.api.config;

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
		@NotNull R2 r2,
		boolean dadosDemo) {

	public record Admin(@NotBlank String email, @NotBlank String senha) {
	}

	public record Jwt(@Size(min = 32) String segredo) {
	}

	/** O espaço das fotos na Cloudflare. Sem as chaves, a loja funciona, mas o painel não aceita fotos novas. */
	public record R2(String endereco, String bucket, String chave, String segredo) {

		public boolean ligado() {
			return !endereco.isBlank() && !chave.isBlank() && !segredo.isBlank();
		}

		@Override
		public String toString() {
			return "R2[" + endereco + ", " + bucket + "]";
		}
	}
}
