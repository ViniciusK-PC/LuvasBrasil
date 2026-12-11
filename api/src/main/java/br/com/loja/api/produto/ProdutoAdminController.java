package br.com.loja.api.produto;

import java.util.List;

import br.com.loja.api.produto.ProdutoResponses.Admin;
import br.com.loja.api.produto.ProdutoResponses.Pagina;
import br.com.loja.api.produto.ProdutoResponses.TotalDoTipo;
import jakarta.validation.Valid;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/produtos")
@Transactional
class ProdutoAdminController {

	private final ProdutoRepository produtos;
	private final ProdutoService service;

	ProdutoAdminController(ProdutoRepository produtos, ProdutoService service) {
		this.produtos = produtos;
		this.service = service;
	}

	@GetMapping
	Pagina<Admin> listar(@RequestParam(required = false) String busca, @RequestParam(required = false) Tipo tipo,
			@RequestParam(defaultValue = "1") int pagina) {
		PageRequest pageable = PageRequest.of(Math.max(pagina, 1) - 1, 20, Sort.by("id").descending());
		Specification<Produto> filtro = Busca.comoFiltro(busca);
		if (tipo != null) {
			filtro = filtro.and((p, consulta, cb) -> cb.equal(p.get("tipo"), tipo));
		}
		return Pagina.de(produtos.findAll(filtro, pageable).map(Admin::de));
	}

	@GetMapping("/tipos")
	List<TotalDoTipo> tipos() {
		return produtos.totaisPorTipo();
	}

	@GetMapping("/{id}")
	Admin detalhar(@PathVariable Long id) {
		return Admin.de(service.buscar(id));
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	Admin criar(@Valid @RequestBody ProdutoRequest dados) {
		return Admin.de(service.criar(dados));
	}

	@PutMapping("/{id}")
	Admin editar(@PathVariable Long id, @Valid @RequestBody ProdutoRequest dados) {
		return Admin.de(service.editar(id, dados));
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	void remover(@PathVariable Long id) {
		service.remover(id);
	}

	@PostMapping("/{id}/imagens")
	Admin adicionarFotos(@PathVariable Long id, @RequestParam List<MultipartFile> arquivos,
			@RequestParam List<MultipartFile> miniaturas) {
		return Admin.de(service.adicionarFotos(id, arquivos, miniaturas));
	}

	@DeleteMapping("/{id}/imagens/{imagemId}")
	Admin removerFoto(@PathVariable Long id, @PathVariable Long imagemId) {
		return Admin.de(service.removerFoto(id, imagemId));
	}

	@PutMapping("/{id}/imagens/{imagemId}/capa")
	Admin definirCapa(@PathVariable Long id, @PathVariable Long imagemId) {
		return Admin.de(service.definirCapa(id, imagemId));
	}
}
