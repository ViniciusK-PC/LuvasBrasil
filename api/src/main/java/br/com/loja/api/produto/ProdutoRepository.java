package br.com.loja.api.produto;

import java.util.List;
import java.util.Optional;

import br.com.loja.api.produto.ProdutoResponses.Modelo;
import br.com.loja.api.produto.ProdutoResponses.TotalDoTipo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

public interface ProdutoRepository extends JpaRepository<Produto, Long>, JpaSpecificationExecutor<Produto> {

	boolean existsBySlug(String slug);

	Optional<Produto> findBySlugAndAtivoTrue(String slug);

	/** As cores de um modelo, da mais nova para a mais antiga. */
	@Query("select p from Produto p where p.ativo = true and lower(p.modelo) = lower(:modelo) order by p.id desc")
	List<Produto> ativosDoModelo(String modelo);

	@Query("""
			select new br.com.loja.api.produto.ProdutoResponses$Modelo(p.categoria, p.modelo) from Produto p
			where p.ativo = true and p.modelo is not null
			group by p.categoria, p.modelo order by max(p.id) desc
			""")
	List<Modelo> modelosAtivos();

	@Query("select new br.com.loja.api.produto.ProdutoResponses$TotalDoTipo(p.tipo, count(p)) from Produto p group by p.tipo")
	List<TotalDoTipo> totaisPorTipo();

	/** Códigos como #ffe14a, um por cor principal em uso na loja. */
	@Query("""
			select distinct p.corPrimaria from Produto p
			where p.ativo = true and (:categoria is null or p.categoria = :categoria)
			""")
	List<String> coresAtivas(Categoria categoria);

	@Query("""
			select distinct p.marca from Produto p
			where p.ativo = true and (:categoria is null or p.categoria = :categoria) order by p.marca
			""")
	List<String> marcasAtivas(Categoria categoria);

	@Query("""
			select distinct v.tamanho from Variacao v
			where v.produto.ativo = true and v.estoque > 0 and (:categoria is null or v.produto.categoria = :categoria)
			""")
	List<String> tamanhosDisponiveis(Categoria categoria);
}
