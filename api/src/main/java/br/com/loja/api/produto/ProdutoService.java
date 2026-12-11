package br.com.loja.api.produto;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import br.com.loja.api.erro.ErroDeNegocio;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

@Service
@Transactional
public class ProdutoService {

	private static final int MAXIMO_DE_FOTOS = 12;

	private final ProdutoRepository produtos;
	private final ArmazenamentoDeImagens imagens;

	ProdutoService(ProdutoRepository produtos, ArmazenamentoDeImagens imagens) {
		this.produtos = produtos;
		this.imagens = imagens;
	}

	public Produto criar(ProdutoRequest dados) {
		validar(dados);
		Produto produto = new Produto(slugLivre(dados.nome()));
		produto.aplicar(dados);
		return produtos.save(produto);
	}

	/** O slug não muda na edição, para não quebrar links já compartilhados. */
	Produto editar(Long id, ProdutoRequest dados) {
		validar(dados);
		Produto produto = buscar(id);
		produto.aplicar(dados);
		produtos.flush();
		return produto;
	}

	void remover(Long id) {
		Produto produto = buscar(id);
		List<String> arquivos = produto.getImagens().stream().map(Imagem::getArquivo).toList();
		produtos.delete(produto);
		aposConfirmar(() -> arquivos.forEach(imagens::apagar));
	}

	/** Cada foto vem com a sua miniatura, na mesma ordem. */
	Produto adicionarFotos(Long id, List<MultipartFile> fotos, List<MultipartFile> miniaturas) {
		if (fotos.size() != miniaturas.size()) {
			throw ErroDeNegocio.campo("arquivos", "Não conseguimos ler as fotos. Tente de novo.");
		}
		Produto produto = buscar(id);
		if (produto.getImagens().size() + fotos.size() > MAXIMO_DE_FOTOS) {
			throw ErroDeNegocio.campo("arquivos", "Cada produto pode ter até " + MAXIMO_DE_FOTOS + " fotos.");
		}
		List<String> salvos = new ArrayList<>();
		try {
			for (int i = 0; i < fotos.size(); i++) {
				String arquivo = imagens.salvar(fotos.get(i), miniaturas.get(i));
				salvos.add(arquivo);
				produto.adicionarImagem(arquivo);
			}
			produtos.flush();
		} catch (RuntimeException e) {
			salvos.forEach(imagens::apagar);
			throw e;
		}
		return produto;
	}

	Produto removerFoto(Long id, Long imagemId) {
		Produto produto = buscar(id);
		Imagem imagem = foto(produto, imagemId);
		produto.removerImagem(imagem);
		aposConfirmar(() -> imagens.apagar(imagem.getArquivo()));
		return produto;
	}

	Produto definirCapa(Long id, Long imagemId) {
		Produto produto = buscar(id);
		produto.definirCapa(foto(produto, imagemId));
		return produto;
	}

	@Transactional(readOnly = true)
	Produto buscar(Long id) {
		return produtos.findById(id).orElseThrow(() -> ErroDeNegocio.naoEncontrado("Produto não encontrado."));
	}

	private static Imagem foto(Produto produto, Long imagemId) {
		return produto.getImagens().stream().filter(i -> i.getId().equals(imagemId)).findFirst()
				.orElseThrow(() -> ErroDeNegocio.naoEncontrado("Foto não encontrada."));
	}

	private static void validar(ProdutoRequest dados) {
		Integer promocional = dados.precoPromocionalCentavos();
		if (promocional != null && promocional >= dados.precoCentavos()) {
			throw ErroDeNegocio.campo("precoPromocionalCentavos", "O preço promocional precisa ser menor que o preço.");
		}
		Set<String> vistos = new HashSet<>();
		for (VariacaoRequest v : dados.variacoes()) {
			if (!vistos.add(v.tamanhoNormalizado())) {
				throw ErroDeNegocio.campo("variacoes", "O tamanho " + v.tamanhoNormalizado() + " está repetido.");
			}
		}
	}

	private String slugLivre(String nome) {
		String base = Normalizer.normalize(nome, Normalizer.Form.NFD)
				.replaceAll("\\p{M}", "")
				.toLowerCase()
				.replaceAll("[^a-z0-9]+", "-")
				.replaceAll("^-|-$", "");
		if (base.isEmpty()) {
			base = "produto";
		}
		String slug = base;
		for (int i = 2; produtos.existsBySlug(slug); i++) {
			slug = base + "-" + i;
		}
		return slug;
	}

	/** Só mexe nos arquivos depois que o banco confirmou, para uma falha não deixar produto sem foto. */
	private static void aposConfirmar(Runnable acao) {
		TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
			@Override
			public void afterCommit() {
				acao.run();
			}
		});
	}
}
