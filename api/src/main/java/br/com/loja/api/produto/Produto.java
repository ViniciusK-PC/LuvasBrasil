package br.com.loja.api.produto;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;

import org.hibernate.annotations.Formula;

@Entity
public class Produto {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String nome;
	private String slug;
	private String marca;
	private String modelo;
	private String descricao;

	@Enumerated(EnumType.STRING)
	private Tipo tipo;

	/** Vem do tipo. Fica guardada para a loja filtrar por ela. */
	@Enumerated(EnumType.STRING)
	private Categoria categoria;

	/** Só as luvas têm linha e corte. */
	@Enumerated(EnumType.STRING)
	private Linha linha;

	@Enumerated(EnumType.STRING)
	private Corte corte;

	private String palma;
	private boolean protecaoDedos;
	private int precoCentavos;
	private Integer precoPromocionalCentavos;

	/** Preço que o cliente paga; calculado no banco para dar para ordenar por ele. */
	@Formula("coalesce(preco_promocional_centavos, preco_centavos)")
	private Integer precoVendaCentavos;

	private String corPrimaria;
	private String corSecundaria;
	private boolean destaque;
	private boolean ativo;
	private Instant criadoEm;

	/** Palavras pelas quais o produto é achado, preparadas por {@link Busca}. */
	private String busca;

	@OneToMany(mappedBy = "produto", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<Variacao> variacoes = new ArrayList<>();

	@OneToMany(mappedBy = "produto", cascade = CascadeType.ALL, orphanRemoval = true)
	@OrderBy("ordem, id")
	private List<Imagem> imagens = new ArrayList<>();

	protected Produto() {
	}

	Produto(String slug) {
		this.slug = slug;
		this.criadoEm = Instant.now();
	}

	void aplicar(ProdutoRequest dados) {
		nome = dados.nome().strip();
		marca = dados.marca().strip();
		modelo = dados.modelo() == null || dados.modelo().isBlank() ? null : dados.modelo().strip();
		descricao = dados.descricao() == null ? "" : dados.descricao().strip();
		tipo = dados.tipo();
		categoria = tipo.categoria();
		boolean luva = categoria == Categoria.LUVAS;
		linha = luva ? dados.linha() : null;
		corte = luva ? dados.corte() : null;
		palma = !luva || dados.palma() == null ? "" : dados.palma().strip();
		protecaoDedos = luva && dados.protecaoDedos();
		precoCentavos = dados.precoCentavos();
		precoPromocionalCentavos = dados.precoPromocionalCentavos();
		corPrimaria = dados.corPrimaria();
		corSecundaria = dados.corSecundaria();
		destaque = dados.destaque();
		ativo = dados.ativo();
		busca = Busca.palavrasDe(this);

		// Mantém o registro dos tamanhos que continuam, porque os pedidos apontam para ele.
		Map<String, Integer> novos = dados.variacoes().stream()
				.collect(Collectors.toMap(VariacaoRequest::tamanhoNormalizado, VariacaoRequest::estoque));
		variacoes.removeIf(v -> !novos.containsKey(v.getTamanho()));
		variacoes.forEach(v -> v.setEstoque(novos.remove(v.getTamanho())));
		novos.forEach((tamanho, estoque) -> variacoes.add(new Variacao(this, tamanho, estoque)));
	}

	void adicionarImagem(String arquivo) {
		int ordem = imagens.stream().mapToInt(Imagem::getOrdem).max().orElse(0) + 1;
		imagens.add(new Imagem(this, arquivo, ordem));
	}

	void removerImagem(Imagem imagem) {
		imagens.remove(imagem);
	}

	void definirCapa(Imagem capa) {
		imagens.remove(capa);
		imagens.addFirst(capa);
		for (int i = 0; i < imagens.size(); i++) {
			imagens.get(i).setOrdem(i);
		}
	}

	public int precoDeVenda() {
		return precoPromocionalCentavos != null ? precoPromocionalCentavos : precoCentavos;
	}

	public List<Variacao> variacoesOrdenadas() {
		return variacoes.stream()
				.sorted(Comparator.comparing(Variacao::getTamanho, Variacao.ORDEM_DE_TAMANHO))
				.toList();
	}

	public String capa() {
		return imagens.isEmpty() ? null : imagens.getFirst().getUrl();
	}

	public Long getId() {
		return id;
	}

	public String getNome() {
		return nome;
	}

	public String getSlug() {
		return slug;
	}

	public String getMarca() {
		return marca;
	}

	public String getModelo() {
		return modelo;
	}

	public String getDescricao() {
		return descricao;
	}

	public Tipo getTipo() {
		return tipo;
	}

	public Categoria getCategoria() {
		return categoria;
	}

	public Linha getLinha() {
		return linha;
	}

	public Corte getCorte() {
		return corte;
	}

	public String getPalma() {
		return palma;
	}

	public boolean isProtecaoDedos() {
		return protecaoDedos;
	}

	public int getPrecoCentavos() {
		return precoCentavos;
	}

	public Integer getPrecoPromocionalCentavos() {
		return precoPromocionalCentavos;
	}

	public String getCorPrimaria() {
		return corPrimaria;
	}

	public String getCorSecundaria() {
		return corSecundaria;
	}

	public boolean isDestaque() {
		return destaque;
	}

	public boolean isAtivo() {
		return ativo;
	}

	public List<Imagem> getImagens() {
		return imagens;
	}
}
