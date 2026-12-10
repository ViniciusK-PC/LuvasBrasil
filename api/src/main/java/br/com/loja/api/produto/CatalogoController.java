package br.com.loja.api.produto;

import java.util.List;

import br.com.loja.api.erro.ErroDeNegocio;
import br.com.loja.api.produto.ProdutoResponses.Detalhe;
import br.com.loja.api.produto.ProdutoResponses.Filtros;
import br.com.loja.api.produto.ProdutoResponses.Modelo;
import br.com.loja.api.produto.ProdutoResponses.Pagina;
import br.com.loja.api.produto.ProdutoResponses.Resumo;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@Transactional(readOnly = true)
class CatalogoController {

	private final ProdutoRepository produtos;

	CatalogoController(ProdutoRepository produtos) {
		this.produtos = produtos;
	}

	@GetMapping("/produtos")
	Pagina<Resumo> listar(
			@RequestParam(required = false) String busca,
			@RequestParam(required = false) Categoria categoria,
			@RequestParam(required = false) String modelo,
			@RequestParam(required = false) Linha linha,
			@RequestParam(required = false) Corte corte,
			@RequestParam(required = false) Cor cor,
			@RequestParam(required = false) String marca,
			@RequestParam(required = false) String tamanho,
			@RequestParam(required = false) Boolean destaque,
			@RequestParam(defaultValue = "false") boolean umPorModelo,
			@RequestParam(defaultValue = "novidades") String ordem,
			@RequestParam(defaultValue = "1") int pagina,
			@RequestParam(defaultValue = "12") int porPagina) {
		Sort ordenacao = switch (ordem) {
			case "menor-preco" -> Sort.by("precoVendaCentavos").ascending();
			case "maior-preco" -> Sort.by("precoVendaCentavos").descending();
			default -> Sort.by("criadoEm").descending();
		};
		PageRequest pageable = PageRequest.of(Math.max(pagina, 1) - 1, Math.clamp(porPagina, 1, 48),
				ordenacao.and(Sort.by("id").descending()));
		List<String> cores = cor == null ? null
				: produtos.coresAtivas(null).stream().filter(c -> Cor.de(c) == cor).toList();
		FiltroDoCatalogo filtro = new FiltroDoCatalogo(busca, categoria, vazioParaNulo(modelo), linha, corte,
				vazioParaNulo(marca), vazioParaNulo(tamanho), destaque, cores, umPorModelo);
		return Pagina.de(produtos.findAll(filtro, pageable).map(Resumo::de));
	}

	@GetMapping("/produtos/{slug}")
	Detalhe detalhar(@PathVariable String slug) {
		Produto produto = produtos.findBySlugAndAtivoTrue(slug)
				.orElseThrow(() -> ErroDeNegocio.naoEncontrado("Produto não encontrado."));
		return Detalhe.de(produto,
				produto.getModelo() == null ? List.of() : produtos.ativosDoModelo(produto.getModelo()));
	}

	@GetMapping("/filtros")
	Filtros filtros(@RequestParam(required = false) Categoria categoria) {
		return new Filtros(produtos.marcasAtivas(categoria),
				produtos.tamanhosDisponiveis(categoria).stream().sorted(Variacao.ORDEM_DE_TAMANHO).toList(),
				produtos.coresAtivas(categoria).stream().map(Cor::de).distinct().sorted().toList());
	}

	/** Para o menu e os filtros: os modelos de cada categoria, na ordem da loja. */
	@GetMapping("/modelos")
	List<Modelo> modelos() {
		return produtos.modelosAtivos();
	}

	private static String vazioParaNulo(String valor) {
		return valor == null || valor.isBlank() ? null : valor;
	}
}
