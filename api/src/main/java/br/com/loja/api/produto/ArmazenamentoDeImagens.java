package br.com.loja.api.produto;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

import br.com.loja.api.config.LojaProperties;
import br.com.loja.api.erro.ErroDeNegocio;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
class ArmazenamentoDeImagens {

	private static final Logger log = LoggerFactory.getLogger(ArmazenamentoDeImagens.class);

	private final Path pasta;
	private final boolean aceitaFotos;

	ArmazenamentoDeImagens(LojaProperties props) throws IOException {
		this.pasta = Files.createDirectories(props.uploads().toAbsolutePath().normalize());
		this.aceitaFotos = props.aceitaFotos();
	}

	/** Salva com nome aleatório; o tipo vem do conteúdo, nunca do nome enviado. */
	String salvar(MultipartFile foto) {
		if (!aceitaFotos) {
			throw ErroDeNegocio.campo("arquivos", "O envio de fotos ainda não está ligado neste site.");
		}
		try {
			byte[] bytes = foto.getBytes();
			String arquivo = UUID.randomUUID() + "." + extensao(bytes);
			Files.write(pasta.resolve(arquivo), bytes);
			return arquivo;
		} catch (IOException e) {
			throw new UncheckedIOException(e);
		}
	}

	void apagar(String arquivo) {
		try {
			Files.deleteIfExists(pasta.resolve(arquivo));
		} catch (IOException e) {
			log.warn("Não foi possível apagar a foto {}", arquivo, e);
		}
	}

	private static String extensao(byte[] b) {
		if (b.length > 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
			return "jpg";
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
