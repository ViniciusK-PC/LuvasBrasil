package br.com.loja.api.produto;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;

import org.springframework.data.jpa.domain.Specification;

/** O que o cliente escolheu no catálogo. O que vier nulo não filtra. */
record FiltroDoCatalogo(String busca, Categoria categoria, String modelo, Linha linha, Corte corte, String marca,
		String tamanho, Boolean destaque, List<String> cores, boolean umPorModelo) implements Specification<Produto> {

	@Override
	public Predicate toPredicate(Root<Produto> p, CriteriaQuery<?> consulta, CriteriaBuilder cb) {
		List<Predicate> filtros = new ArrayList<>();
		filtros.add(cb.isTrue(p.get("ativo")));
		filtros.add(Busca.comoFiltro(busca).toPredicate(p, consulta, cb));
		igual(cb, p, "categoria", categoria, filtros);
		igual(cb, p, "linha", linha, filtros);
		igual(cb, p, "corte", corte, filtros);
		igual(cb, p, "marca", marca, filtros);
		igual(cb, p, "modelo", modelo, filtros);
		igual(cb, p, "destaque", destaque, filtros);
		if (cores != null) {
			filtros.add(p.get("corPrimaria").in(cores));
		}
		if (tamanho != null) {
			Subquery<Integer> sub = consulta.subquery(Integer.class);
			Root<Variacao> v = sub.from(Variacao.class);
			sub.select(cb.literal(1)).where(cb.equal(v.get("produto"), p), cb.equal(v.get("tamanho"), tamanho),
					cb.greaterThan(v.get("estoque"), 0));
			filtros.add(cb.exists(sub));
		}
		if (umPorModelo) {
			filtros.add(p.get("id").in(ultimoDeCadaModelo(consulta, cb)));
		}
		return cb.and(filtros.toArray(Predicate[]::new));
	}

	/** A cor mais nova de cada modelo, entre as que têm estoque. */
	private static Subquery<Long> ultimoDeCadaModelo(CriteriaQuery<?> consulta, CriteriaBuilder cb) {
		Subquery<Long> sub = consulta.subquery(Long.class);
		Root<Variacao> v = sub.from(Variacao.class);
		var produto = v.<Variacao, Produto>join("produto");
		return sub.select(cb.max(produto.get("id")))
				.where(cb.isTrue(produto.get("ativo")), cb.greaterThan(v.get("estoque"), 0))
				.groupBy(cb.coalesce(produto.get("modelo"), produto.get("slug")));
	}

	private static void igual(CriteriaBuilder cb, Root<Produto> p, String campo, Object valor, List<Predicate> filtros) {
		if (valor != null) {
			filtros.add(cb.equal(p.get(campo), valor));
		}
	}
}
