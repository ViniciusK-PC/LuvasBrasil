package br.com.loja.api.pedido;

import java.util.List;

import br.com.loja.api.pedido.PedidoResponses.Admin;
import br.com.loja.api.pedido.PedidoResponses.Linha;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/pedidos")
@Transactional
class PedidoAdminController {

	record StatusRequest(@NotNull StatusPedido status) {
	}

	private final PedidoService service;

	PedidoAdminController(PedidoService service) {
		this.service = service;
	}

	@GetMapping
	List<Linha> listar(@RequestParam(required = false) StatusPedido status) {
		return service.listar(status).stream().map(Linha::de).toList();
	}

	@GetMapping("/{id}")
	Admin detalhar(@PathVariable Long id) {
		return Admin.de(service.buscar(id));
	}

	@PutMapping("/{id}/status")
	Admin mudarStatus(@PathVariable Long id, @Valid @RequestBody StatusRequest dados) {
		return Admin.de(service.mudarStatus(id, dados.status()));
	}
}
