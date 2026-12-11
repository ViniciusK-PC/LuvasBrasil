package br.com.loja.api.produto;

import java.util.List;

import org.springframework.data.domain.Page;

/** Formatos de resposta da API de produtos. */
final class ProdutoResponses {

	private ProdutoResponses() {
	}

	record Pagina<T>(List<T> itens, int pagina, int totalPaginas, long total) {

		static <T> Pagina<T> de(Page<T> page) {
			return new Pagina<>(page.getContent(), page.getNumber() + 1, page.getTotalPages(), page.getTotalElements());
		}
	}

	record Tamanho(Long id, String tamanho, int estoque) {

		static Tamanho de(Variacao v) {
			return new Tamanho(v.getId(), v.getTamanho(), v.getEstoque());
		}
	}

	record Resumo(String nome, String slug, String marca, String modelo, Categoria categoria, Linha linha, Corte corte,
			int precoCentavos, Integer precoPromocionalCentavos, String corPrimaria, String corSecundaria, String imagem,
			List<Tamanho> tamanhos) {

		static Resumo de(Produto p) {
			return new Resumo(p.getNome(), p.getSlug(), p.getMarca(), p.getModelo(), p.getCategoria(), p.getLinha(),
					p.getCorte(), p.getPrecoCentavos(), p.getPrecoPromocionalCentavos(), p.getCorPrimaria(), p.getCorSecundaria(), p.capa(),
					p.variacoesOrdenadas().stream().map(Tamanho::de).toList());
		}
	}

	/** O mesmo produto em outra cor. */
	record OpcaoDeCor(String nome, String slug, Cor cor, Corte corte, String corPrimaria, String corSecundaria,
			String imagem) {

		static OpcaoDeCor de(Produto p) {
			return new OpcaoDeCor(p.getNome(), p.getSlug(), Cor.de(p.getCorPrimaria()), p.getCorte(),
					p.getCorPrimaria(), p.getCorSecundaria(), p.capa());
		}
	}

	record Detalhe(String nome, String slug, String marca, String modelo, String descricao, Categoria categoria,
			Linha linha, Corte corte, String palma, boolean protecaoDedos, int precoCentavos,
			Integer precoPromocionalCentavos, String corPrimaria, String corSecundaria, List<String> imagens, List<Tamanho> tamanhos, List<OpcaoDeCor> cores) {

		static Detalhe de(Produto p, List<Produto> mesmoModelo) {
			return new Detalhe(p.getNome(), p.getSlug(), p.getMarca(), p.getModelo(), p.getDescricao(), p.getCategoria(),
					p.getLinha(), p.getCorte(), p.getPalma(), p.isProtecaoDedos(), p.getPrecoCentavos(), p.getPrecoPromocionalCentavos(),
					p.getCorPrimaria(), p.getCorSecundaria(), p.getImagens().stream().map(Imagem::getUrl).toList(),
					p.variacoesOrdenadas().stream().map(Tamanho::de).toList(),
					mesmoModelo.stream().map(OpcaoDeCor::de).toList());
		}
	}

	record Foto(Long id, String url) {
	}

	record Admin(Long id, String nome, String slug, String marca, String modelo, String descricao, Tipo tipo,
			Categoria categoria, Linha linha, Corte corte, String palma, boolean protecaoDedos, int precoCentavos, Integer precoPromocionalCentavos,
			String corPrimaria, String corSecundaria, boolean destaque, boolean ativo, List<Foto> imagens,
			List<Tamanho> tamanhos) {

		static Admin de(Produto p) {
			return new Admin(p.getId(), p.getNome(), p.getSlug(), p.getMarca(), p.getModelo(), p.getDescricao(),
					p.getTipo(), p.getCategoria(), p.getLinha(), p.getCorte(), p.getPalma(), p.isProtecaoDedos(),
					p.getPrecoCentavos(), p.getPrecoPromocionalCentavos(), p.getCorPrimaria(), p.getCorSecundaria(), p.isDestaque(),
					p.isAtivo(), p.getImagens().stream().map(i -> new Foto(i.getId(), i.getUrl())).toList(),
					p.variacoesOrdenadas().stream().map(Tamanho::de).toList());
		}
	}

	record Modelo(Categoria categoria, String modelo) {
	}

	/** Quantos produtos existem de um tipo, contando os ocultos. */
	record TotalDoTipo(Tipo tipo, long total) {
	}

	record Filtros(List<String> marcas, List<String> tamanhos, List<Cor> cores) {
	}
}
