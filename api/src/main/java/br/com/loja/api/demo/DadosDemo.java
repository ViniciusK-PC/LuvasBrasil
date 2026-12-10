package br.com.loja.api.demo;

import java.util.List;

import br.com.loja.api.config.LojaProperties;
import br.com.loja.api.produto.Categoria;
import br.com.loja.api.produto.Corte;
import br.com.loja.api.produto.Linha;
import br.com.loja.api.produto.ProdutoRepository;
import br.com.loja.api.produto.ProdutoRequest;
import br.com.loja.api.produto.ProdutoService;
import br.com.loja.api.produto.VariacaoRequest;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

/** Produtos inventados para ver a loja funcionando. Só entram com DADOS_DEMO=true e catálogo vazio. */
@Component
class DadosDemo implements ApplicationRunner {

	private static final String AVISO = "Produto de demonstração: troque este texto, o preço e as fotos no painel.";

	private final LojaProperties props;
	private final ProdutoRepository produtos;
	private final ProdutoService service;

	DadosDemo(LojaProperties props, ProdutoRepository produtos, ProdutoService service) {
		this.props = props;
		this.produtos = produtos;
		this.service = service;
	}

	@Override
	public void run(ApplicationArguments args) {
		if (!props.dadosDemo() || produtos.count() > 0) {
			return;
		}
		// O último criado aparece primeiro na loja.
		criar("Primeiro Passo Vermelha", "Primeiro Passo", "Marca B", Linha.INFANTIL, Corte.FLAT, 7990, null, "#f2442e", "#f4f4f4", false, false, t("4", 4, "5", 2, "6", 6));
		criar("Primeiro Passo Azul", "Primeiro Passo", "Marca B", Linha.INFANTIL, Corte.FLAT, 7990, null, "#8fd3ff", "#f2442e", false, false, t("4", 6, "5", 8, "6", 3));
		criar("Paredinha Preta", "Paredinha", "Marca A", Linha.INFANTIL, Corte.ROLL, 9990, 8990, "#17181c", "#ffd02b", false, false, t("4", 3, "5", 4, "6", 5, "7", 2));
		criar("Paredinha Azul", "Paredinha", "Marca A", Linha.INFANTIL, Corte.ROLL, 9990, 8990, "#1f4fd8", "#ffd02b", false, false, t("4", 2, "5", 1, "6", 0, "7", 3));
		criar("Paredinha Amarela", "Paredinha", "Marca A", Linha.INFANTIL, Corte.ROLL, 9990, 8990, "#ffd02b", "#1f4fd8", true, false, t("4", 2, "5", 0, "6", 5, "7", 4));
		criar("Segunda Bola Branca", "", "Marca A", Linha.INICIANTE, Corte.FLAT, 12990, null, "#eef1f0", "#1a2b24", false, false, t("8", 0, "9", 0, "10", 0));
		criar("Linha de Fundo Preta", "Linha de Fundo", "Marca B", Linha.INICIANTE, Corte.ROLL, 17990, 15990, "#202227", "#63c98a", false, false, t("8", 4, "9", 4, "10", 3, "11", 2));
		criar("Linha de Fundo Verde", "Linha de Fundo", "Marca B", Linha.INICIANTE, Corte.ROLL, 17990, 15990, "#1fa463", "#0e2f5c", true, false, t("8", 5, "9", 7, "10", 2, "11", 1));
		criar("Reflexo Roxa", "Reflexo", "Marca B", Linha.INICIANTE, Corte.NEGATIVO, 14990, 11990, "#6a2fc4", "#c8f000", false, true, t("7", 2, "8", 5, "9", 5, "10", 1));
		criar("Reflexo Rosa", "Reflexo", "Marca B", Linha.INICIANTE, Corte.NEGATIVO, 14990, 11990, "#f58ac0", "#2b1a5a", true, true, t("7", 4, "8", 9, "9", 6));
		criar("Mão Trocada Vermelha", "Mão Trocada", "Marca A", Linha.PROFISSIONAL, Corte.HIBRIDO, 39990, 34990, "#d7281f", "#f7f7f2", false, true, t("8", 2, "9", 5, "10", 3));
		criar("Mão Trocada Branca", "Mão Trocada", "Marca A", Linha.PROFISSIONAL, Corte.HIBRIDO, 39990, 34990, "#f7f7f2", "#e3331f", true, true, t("8", 3, "9", 4, "10", 4));
		criar("Muralha Azul", "Muralha", "Marca A", Linha.PROFISSIONAL, Corte.ROLL, 32990, 28990, "#1668e0", "#f4f4f4", false, false, t("8", 4, "9", 5, "10", 5, "11", 1));
		criar("Travessão Branca", "Travessão", "Marca B", Linha.PROFISSIONAL, Corte.NEGATIVO, 39990, 32990, "#f2f2f2", "#17181c", false, true, t("8", 3, "8.5", 1, "9", 4, "10", 4));
		criar("Travessão Laranja", "Travessão", "Marca B", Linha.PROFISSIONAL, Corte.NEGATIVO, 39990, 32990, "#ff7a1a", "#16223d", true, true, t("8", 2, "8.5", 3, "9", 5, "10", 0));
		criar("Muralha Neon", "Muralha", "Marca A", Linha.PROFISSIONAL, Corte.ROLL, 32990, 28990, "#c8f000", "#17181c", true, false, t("7", 1, "8", 6, "9", 8, "10", 5, "11", 2));
		criar("Muralha Preta", "Muralha", "Marca A", Linha.PROFISSIONAL, Corte.ROLL, 32990, 28990, "#17181c", "#c8f000", true, false, t("7", 2, "8", 7, "9", 9, "10", 6, "11", 3));
	}

	private void criar(String nome, String modelo, String marca, Linha linha, Corte corte, int preco, Integer promocao,
			String cor1, String cor2, boolean destaque, boolean protecao, List<VariacaoRequest> tamanhos) {
		service.criar(new ProdutoRequest(nome, marca, modelo, AVISO, Categoria.LUVAS, linha, corte, "", protecao, preco, promocao, cor1,
				cor2, destaque, true, tamanhos));
	}

	private static List<VariacaoRequest> t(Object... pares) {
		return java.util.stream.IntStream.range(0, pares.length / 2)
				.mapToObj(i -> new VariacaoRequest((String) pares[i * 2], (Integer) pares[i * 2 + 1]))
				.toList();
	}
}
