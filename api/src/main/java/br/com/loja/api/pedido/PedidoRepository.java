package br.com.loja.api.pedido;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

interface PedidoRepository extends JpaRepository<Pedido, Long> {

	Optional<Pedido> findByCodigo(String codigo);

	List<Pedido> findTop200ByOrderByIdDesc();

	List<Pedido> findTop200ByStatusOrderByIdDesc(StatusPedido status);
}
