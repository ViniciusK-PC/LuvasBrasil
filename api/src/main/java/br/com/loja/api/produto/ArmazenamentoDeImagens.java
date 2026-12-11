package br.com.loja.api.produto;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

import br.com.loja.api.config.LojaProperties;
import br.com.loja.api.erro.ErroDeNegocio;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.checksums.RequestChecksumCalculation;
import software.amazon.awssdk.core.checksums.ResponseChecksumValidation;
import software.amazon.awssdk.core.exception.SdkException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.http.urlconnection.UrlConnectionHttpClient;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3Configuration;

/** As fotos ficam no R2, da Cloudflare: a normal com o nome do arquivo e a pequena dentro de p/. */
@Component
class ArmazenamentoDeImagens {

	private static final Logger log = LoggerFactory.getLogger(ArmazenamentoDeImagens.class);

	private final LojaProperties.R2 r2;
	private S3Client cliente;

	ArmazenamentoDeImagens(LojaProperties props) {
		this.r2 = props.r2();
	}

	/** Salva com nome aleatório; o tipo vem do conteúdo, nunca do nome enviado. */
	String salvar(MultipartFile foto, MultipartFile miniatura) {
		if (!r2.ligado()) {
			throw ErroDeNegocio.campo("arquivos", "O envio de fotos ainda não está ligado.");
		}
		byte[] normal = ler(foto);
		byte[] pequena = ler(miniatura);
		String tipo = tipo(normal);
		String tipoDaPequena = tipo(pequena);
		String arquivo = UUID.randomUUID() + "." + tipo.replace("jpeg", "jpg");
		try {
			enviar(arquivo, tipo, normal);
			enviar("p/" + arquivo, tipoDaPequena, pequena);
		} catch (SdkException e) {
			apagar(arquivo);
			throw e;
		}
		return arquivo;
	}

	void apagar(String arquivo) {
		if (!r2.ligado()) {
			return;
		}
		for (String nome : new String[] { arquivo, "p/" + arquivo }) {
			try {
				cliente().deleteObject(d -> d.bucket(r2.bucket()).key(nome));
			} catch (SdkException e) {
				log.warn("Não foi possível apagar a foto {}", nome, e);
			}
		}
	}

	private void enviar(String nome, String tipo, byte[] bytes) {
		// O nome nunca se repete, então o navegador pode guardar a foto para sempre.
		cliente().putObject(p -> p.bucket(r2.bucket()).key(nome).contentType("image/" + tipo)
				.cacheControl("public, max-age=31536000, immutable"), RequestBody.fromBytes(bytes));
	}

	/** Só é montado no primeiro uso, para não atrasar a partida da API. */
	private synchronized S3Client cliente() {
		if (cliente == null) {
			cliente = S3Client.builder()
					.endpointOverride(URI.create(r2.endereco()))
					.region(Region.of("auto"))
					.credentialsProvider(StaticCredentialsProvider.create(AwsBasicCredentials.create(r2.chave(), r2.segredo())))
					.serviceConfiguration(S3Configuration.builder().pathStyleAccessEnabled(true).chunkedEncodingEnabled(false).build())
					.requestChecksumCalculation(RequestChecksumCalculation.WHEN_REQUIRED)
					.responseChecksumValidation(ResponseChecksumValidation.WHEN_REQUIRED)
					.httpClientBuilder(UrlConnectionHttpClient.builder())
					.build();
		}
		return cliente;
	}

	private static byte[] ler(MultipartFile foto) {
		try {
			return foto.getBytes();
		} catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	private static String tipo(byte[] b) {
		if (b.length > 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
			return "jpeg";
		}
		if (b.length > 8 && (b[0] & 0xFF) == 0x89 && "PNG".equals(texto(b, 1, 3))) {
			return "png";
		}
		if (b.length > 12 && "RIFF".equals(texto(b, 0, 4)) && "WEBP".equals(texto(b, 8, 4))) {
			return "webp";
		}
		throw ErroDeNegocio.campo("arquivos", "Envie fotos em JPG, PNG ou WebP.");
	}

	private static String texto(byte[] b, int inicio, int tamanho) {
		return new String(b, inicio, tamanho, StandardCharsets.ISO_8859_1);
	}
}
