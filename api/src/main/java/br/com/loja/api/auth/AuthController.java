package br.com.loja.api.auth;

import java.time.Duration;
import java.time.Instant;

import br.com.loja.api.config.LojaProperties;
import br.com.loja.api.erro.ErroDeNegocio;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
class AuthController {

	private static final Duration VALIDADE = Duration.ofHours(8);

	record Login(@NotBlank(message = "Informe o e-mail") String email,
			@NotBlank(message = "Informe a senha") @Size(max = 72, message = "Senha longa demais") String senha) {
	}

	record Sessao(String token, Instant expiraEm) {
	}

	private final String email;
	private final String hashSenha;
	private final PasswordEncoder encoder;
	private final JwtEncoder jwt;

	AuthController(LojaProperties props, PasswordEncoder encoder, JwtEncoder jwt) {
		this.email = props.admin().email();
		this.hashSenha = encoder.encode(props.admin().senha());
		this.encoder = encoder;
		this.jwt = jwt;
	}

	@PostMapping("/login")
	Sessao login(@Valid @RequestBody Login login) {
		// Confere a senha mesmo com e-mail errado, para o tempo de resposta não revelar qual dos dois falhou.
		boolean senhaCerta = encoder.matches(login.senha(), hashSenha);
		if (!senhaCerta || !email.equalsIgnoreCase(login.email().strip())) {
			throw ErroDeNegocio.naoAutorizado("E-mail ou senha incorretos.");
		}
		Instant agora = Instant.now();
		Instant expira = agora.plus(VALIDADE);
		JwtClaimsSet dados = JwtClaimsSet.builder()
				.subject(email).issuedAt(agora).expiresAt(expira).claim("scope", "admin").build();
		JwsHeader cabecalho = JwsHeader.with(MacAlgorithm.HS256).build();
		return new Sessao(jwt.encode(JwtEncoderParameters.from(cabecalho, dados)).getTokenValue(), expira);
	}
}
