package br.com.loja.api.produto;

import java.text.Normalizer;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import jakarta.persistence.criteria.Predicate;

import org.springframework.data.jpa.domain.Specification;

/** A busca ignora acento e maiúscula, e a ordem das palavras não importa. */
final class Busca {

	private Busca() {
	}

	/** Um padrão de LIKE por palavra digitada, tratando % e _ como texto comum. */
	static List<String> padroes(String termo) {
		if (termo == null || termo.isBlank()) {
			return List.of();
		}
		return Arrays.stream(simplificar(termo).strip().split("\\s+"))
				.map(p -> "%" + p.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_") + "%")
				.toList();
	}

	static Specification<Produto> comoFiltro(String termo) {
		return (p, consulta, cb) -> cb.and(padroes(termo).stream()
				.map(padrao -> cb.like(p.get("busca"), padrao, '\\')).toArray(Predicate[]::new));
	}

	/** Tudo por que o cliente pode procurar o produto: "luva preta negativa", "calça azul". */
	static String palavrasDe(Produto p) {
		return Stream.of(p.getNome(), p.getMarca(), p.getModelo(), categoria(p.getCategoria()),
						cor(Cor.de(p.getCorPrimaria())), linha(p.getLinha()), corte(p.getCorte()))
				.filter(Objects::nonNull)
				.map(Busca::simplificar)
				.collect(Collectors.joining(" "));
	}

	private static String categoria(Categoria categoria) {
		return switch (categoria) {
			case LUVAS -> "luva luvas goleiro";
			case ROUPAS -> "roupa roupas goleiro";
			case ACESSORIOS -> "acessorio acessorios goleiro";
		};
	}

	private static String cor(Cor cor) {
		String nome = cor.name();
		return nome.endsWith("O") ? nome + " " + nome.substring(0, nome.length() - 1) + "A" : nome;
	}

	private static String linha(Linha linha) {
		return linha == null ? null : linha.name();
	}

	private static String corte(Corte corte) {
		return corte == null ? null : switch (corte) {
			case HIBRIDO -> "corte hibrido hibrida";
			case NEGATIVO -> "corte negativo negativa";
			case ROLL -> "corte roll finger";
			case FLAT -> "corte flat";
		};
	}

	private static String simplificar(String texto) {
		return Normalizer.normalize(texto, Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT);
	}
}
