package br.com.loja.api.produto;

import java.util.Collection;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface VariacaoRepository extends JpaRepository<Variacao, Long> {

	@Query("select v from Variacao v join fetch v.produto p where v.id in :ids and p.ativo = true")
	List<Variacao> vendaveis(Collection<Long> ids);

	/** Baixa o estoque só se houver o suficiente; devolve 0 quando não há. */
	@Modifying
	@Query("update Variacao v set v.estoque = v.estoque - :quantidade where v.id = :id and v.estoque >= :quantidade")
	int baixarEstoque(Long id, int quantidade);

	@Modifying
	@Query("update Variacao v set v.estoque = v.estoque + :quantidade where v.id = :id")
	void devolverEstoque(Long id, int quantidade);
}
