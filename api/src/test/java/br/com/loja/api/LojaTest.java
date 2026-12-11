package br.com.loja.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.contains;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import javax.sql.DataSource;

import com.jayway.jsonpath.JsonPath;
import com.sun.net.httpserver.HttpServer;
import io.zonky.test.db.postgres.embedded.EmbeddedPostgres;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("teste")
class LojaTest {

	private static final byte[] PNG = { (byte) 0x89, 'P', 'N', 'G', 13, 10, 26, 10, 0, 0 };
	private static final byte[] PNG_PEQUENO = { (byte) 0x89, 'P', 'N', 'G', 13, 10, 26, 10, 0 };

	@TestConfiguration
	static class Banco {

		@Bean(destroyMethod = "close")
		EmbeddedPostgres postgres() throws IOException {
			return EmbeddedPostgres.start();
		}

		@Bean
		DataSource dataSource(EmbeddedPostgres postgres) {
			return postgres.getPostgresDatabase();
		}
	}

	/** Faz o papel da Cloudflare: guarda na memória o que a API envia. */
	private static final Map<String, Arquivo> r2 = new ConcurrentHashMap<>();

	private record Arquivo(byte[] bytes, String tipo, String cache) {
	}

	@DynamicPropertySource
	static void ligarR2(DynamicPropertyRegistry propriedades) throws IOException {
		HttpServer servidor = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
		servidor.createContext("/", pedido -> {
			String caminho = pedido.getRequestURI().getPath();
			byte[] bytes = pedido.getRequestBody().readAllBytes();
			if (pedido.getRequestMethod().equals("PUT")) {
				var cabecalhos = pedido.getRequestHeaders();
				r2.put(caminho, new Arquivo(bytes, cabecalhos.getFirst("Content-Type"), cabecalhos.getFirst("Cache-Control")));
				pedido.sendResponseHeaders(200, -1);
			} else {
				r2.remove(caminho);
				pedido.sendResponseHeaders(204, -1);
			}
			pedido.close();
		});
		servidor.start();
		propriedades.add("loja.r2.endereco", () -> "http://localhost:" + servidor.getAddress().getPort());
	}

	@Autowired
	MockMvc mvc;

	@Autowired
	JdbcTemplate banco;

	String token;

	@BeforeEach
	void preparar() throws Exception {
		r2.clear();
		banco.update("delete from pedido");
		banco.update("delete from produto");
		token = JsonPath.read(corpo(login("admin@teste.local", "senha-de-teste").andExpect(status().isOk())), "$.token");
	}

	// ---- acesso ----

	@Test
	void painelRecusaQuemNaoEntrou() throws Exception {
		mvc.perform(get("/api/admin/produtos")).andExpect(status().isUnauthorized());
		mvc.perform(get("/api/admin/pedidos")).andExpect(status().isUnauthorized());
		mvc.perform(post("/api/admin/produtos").contentType("application/json").content(produto("Luva", true)))
				.andExpect(status().isUnauthorized());
		mvc.perform(delete("/api/admin/produtos/1")).andExpect(status().isUnauthorized());
		mvc.perform(get("/api/admin/produtos").header("Authorization", "Bearer inventado"))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void loginRecusaSenhaOuEmailErrado() throws Exception {
		login("admin@teste.local", "errada").andExpect(status().isUnauthorized());
		login("outro@teste.local", "senha-de-teste").andExpect(status().isUnauthorized());
	}

	// ---- produtos ----

	@Test
	void criaEditaERemoveProduto() throws Exception {
		String criado = corpo(criar(produto("Luva Ação", true)).andExpect(status().isCreated())
				.andExpect(jsonPath("$.slug").value("luva-acao")));
		int id = JsonPath.read(criado, "$.id");
		int idTamanho8 = JsonPath.read(criado, "$.tamanhos[0].id");

		// Edita: mantém o 8 (mesmo registro), tira o 9 e inclui o 10.
		mvc.perform(admin(put("/api/admin/produtos/" + id)).contentType("application/json")
				.content(produto("Luva Nova", true).replace("{\"tamanho\":\"9\",\"estoque\":2}", "{\"tamanho\":\"10\",\"estoque\":7}")))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.nome").value("Luva Nova"))
				.andExpect(jsonPath("$.slug").value("luva-acao"))
				.andExpect(jsonPath("$.tamanhos.length()").value(2))
				.andExpect(jsonPath("$.tamanhos[0].id").value(idTamanho8))
				.andExpect(jsonPath("$.tamanhos[1].tamanho").value("10"))
				.andExpect(jsonPath("$.tamanhos[1].id").isNumber());

		mvc.perform(admin(delete("/api/admin/produtos/" + id))).andExpect(status().isNoContent());
		mvc.perform(get("/api/produtos/luva-acao")).andExpect(status().isNotFound());
	}

	@Test
	void nomesIguaisGanhamEnderecosDiferentes() throws Exception {
		criar(produto("Muralha", true)).andExpect(jsonPath("$.slug").value("muralha"));
		criar(produto("Muralha", true)).andExpect(jsonPath("$.slug").value("muralha-2"));
	}

	@Test
	void validaProduto() throws Exception {
		criar(produto("", true)).andExpect(status().isBadRequest()).andExpect(jsonPath("$.erros.nome").exists());
		criar(produto("Luva", true).replace("\"precoPromocionalCentavos\":null", "\"precoPromocionalCentavos\":20000"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.erros.precoPromocionalCentavos").exists());
		criar(produto("Luva", true).replace("\"tamanho\":\"9\"", "\"tamanho\":\"8\""))
				.andExpect(status().isBadRequest()).andExpect(jsonPath("$.erros.variacoes").exists());
	}

	@Test
	void produtoInativoNaoApareceNaLoja() throws Exception {
		criar(produto("Escondida", false)).andExpect(status().isCreated());
		mvc.perform(get("/api/produtos")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(get("/api/produtos/escondida")).andExpect(status().isNotFound());
		mvc.perform(admin(get("/api/admin/produtos"))).andExpect(jsonPath("$.total").value(1));
	}

	@Test
	void catalogoFiltraEOrdena() throws Exception {
		criar(produto("Barata", true).replace("\"precoCentavos\":15000", "\"precoCentavos\":5000"));
		criar(produto("Cara", true).replace("\"precoCentavos\":15000", "\"precoCentavos\":90000"));
		// De 100,00 por 10,00: na ordenação vale o preço promocional.
		criar(produto("Promo", true).replace("\"precoPromocionalCentavos\":null", "\"precoPromocionalCentavos\":1000"));

		mvc.perform(get("/api/produtos?ordem=menor-preco"))
				.andExpect(jsonPath("$.itens[0].nome").value("Promo"))
				.andExpect(jsonPath("$.itens[2].nome").value("Cara"));
		mvc.perform(get("/api/produtos?busca=CARA")).andExpect(jsonPath("$.total").value(1));
		mvc.perform(get("/api/produtos").param("busca", "%")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(get("/api/produtos?linha=INFANTIL")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(get("/api/produtos?tamanho=9&linha=INICIANTE&corte=ROLL&marca=Teste")).andExpect(jsonPath("$.total").value(3));
		mvc.perform(get("/api/produtos?tamanho=12")).andExpect(jsonPath("$.total").value(0));
	}

	@Test
	void mostraAsCoresDoMesmoModelo() throws Exception {
		criar(produto("Muralha Branca", true).replace("\"descricao\"", "\"modelo\":\"Muralha\",\"descricao\""));
		criar(produto("Muralha Azul", true).replace("#ffffff", "#1668e0").replace("\"descricao\"", "\"modelo\":\" muralha \",\"descricao\""));
		criar(produto("Muralha Oculta", false).replace("\"descricao\"", "\"modelo\":\"Muralha\",\"descricao\""));
		criar(produto("Sozinha", true));

		mvc.perform(get("/api/produtos/muralha-branca")).andExpect(jsonPath("$.cores.length()").value(2))
				.andExpect(jsonPath("$.cores[0].slug").value("muralha-azul"))
				.andExpect(jsonPath("$.cores[0].cor").value("AZUL"));
		mvc.perform(get("/api/produtos/sozinha")).andExpect(jsonPath("$.cores.length()").value(0));
	}

	@Test
	void filtraPorCor() throws Exception {
		criar(produto("Branca", true));
		criar(produto("Azul", true).replace("#ffffff", "#1668e0"));
		criar(produto("Azul clara", true).replace("#ffffff", "#8fd3ff"));

		mvc.perform(get("/api/produtos?cor=AZUL")).andExpect(jsonPath("$.total").value(2));
		mvc.perform(get("/api/produtos?cor=ROSA")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(get("/api/produtos")).andExpect(jsonPath("$.total").value(3));
		mvc.perform(get("/api/filtros")).andExpect(jsonPath("$.cores.length()").value(2))
				.andExpect(jsonPath("$.cores[0]").value("BRANCO"));
	}

	@Test
	void vendeRoupaSemLinhaNemCorte() throws Exception {
		criar(produto("Luva", true));
		criar(roupa("Calça Térmica Azul", "Calça Térmica", "#1668e0"))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.linha").isEmpty()).andExpect(jsonPath("$.corte").isEmpty())
				.andExpect(jsonPath("$.tamanhos[*].tamanho").value(contains("8", "10", "P", "M", "GG")));

		mvc.perform(get("/api/produtos?categoria=ROUPAS")).andExpect(jsonPath("$.total").value(1))
				.andExpect(jsonPath("$.itens[0].categoria").value("ROUPAS"));
		mvc.perform(get("/api/produtos?categoria=ACESSORIOS")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(get("/api/filtros?categoria=ROUPAS")).andExpect(jsonPath("$.cores").value(contains("AZUL")))
				.andExpect(jsonPath("$.tamanhos").value(contains("8", "10", "P", "M")));
		criar(roupa("Sem categoria", "X", "#1668e0").replace("\"CALCA\"", "null"))
				.andExpect(status().isBadRequest()).andExpect(jsonPath("$.erros.tipo").exists());
	}

	@Test
	void buscaIgnoraAcentoEOrdemDasPalavras() throws Exception {
		criar(produto("Reflexão", true));
		criar(roupa("Calça Térmica Azul", "Calça Térmica", "#1668e0"));
		for (String termo : new String[] { "calca", "CALÇA AZUL", "azul calca", "roupa azul", "termica" }) {
			mvc.perform(get("/api/produtos").param("busca", termo)).andExpect(jsonPath("$.total").value(1))
					.andExpect(jsonPath("$.itens[0].slug").value("calca-termica-azul"));
		}
		mvc.perform(get("/api/produtos").param("busca", "luva branca")).andExpect(jsonPath("$.total").value(1));
		mvc.perform(get("/api/produtos").param("busca", "luva azul")).andExpect(jsonPath("$.total").value(0));
		mvc.perform(admin(get("/api/admin/produtos").param("busca", "termica"))).andExpect(jsonPath("$.total").value(1));
	}

	@Test
	void listaModelosEUmaCorDeCadaModelo() throws Exception {
		criar(roupa("Calça Preta", "Calça", "#111111"));
		criar(roupa("Calça Azul", "Calça", "#1668e0"));
		criar(roupa("Calça Verde", "Calça", "#1fa463").replaceAll("\"estoque\":\\d", "\"estoque\":0"));
		criar(produto("Luva A", true));
		criar(produto("Luva B", true));

		mvc.perform(get("/api/modelos")).andExpect(jsonPath("$.length()").value(1))
				.andExpect(jsonPath("$[0].categoria").value("ROUPAS")).andExpect(jsonPath("$[0].modelo").value("Calça"));
		mvc.perform(get("/api/produtos").param("modelo", "Calça")).andExpect(jsonPath("$.total").value(3));
		// Uma por modelo, e nunca a esgotada; quem não tem modelo aparece sempre.
		mvc.perform(get("/api/produtos?umPorModelo=true"))
				.andExpect(jsonPath("$.itens[*].slug").value(contains("luva-b", "luva-a", "calca-azul")));
	}

	@Test
	void painelSeparaPorTipo() throws Exception {
		criar(produto("Luva", true));
		criar(produto("Luva oculta", false));
		criar(roupa("Calça Azul", "Calça", "#1668e0"));
		criar(roupa("Bola Azul", "Bola", "#1668e0").replace("\"CALCA\"", "\"BOLA\""));

		mvc.perform(admin(get("/api/admin/produtos?tipo=LUVA"))).andExpect(jsonPath("$.total").value(2));
		mvc.perform(admin(get("/api/admin/produtos?tipo=BOLA"))).andExpect(jsonPath("$.total").value(1))
				.andExpect(jsonPath("$.itens[0].nome").value("Bola Azul"))
				.andExpect(jsonPath("$.itens[0].categoria").value("ACESSORIOS"));
		mvc.perform(admin(get("/api/admin/produtos?busca=azul"))).andExpect(jsonPath("$.total").value(2));
		mvc.perform(admin(get("/api/admin/produtos?busca=azul&tipo=BOLA"))).andExpect(jsonPath("$.total").value(1));
		mvc.perform(admin(get("/api/admin/produtos/tipos"))).andExpect(jsonPath("$.length()").value(3))
				.andExpect(jsonPath("$[?(@.tipo == 'LUVA')].total").value(2));
		mvc.perform(get("/api/admin/produtos/tipos")).andExpect(status().isUnauthorized());
	}

	// ---- fotos ----

	@Test
	void enviaTrocaCapaERemoveFoto() throws Exception {
		int id = JsonPath.read(corpo(criar(produto("Com foto", true))), "$.id");
		String com2 = corpo(mvc.perform(admin(multipart("/api/admin/produtos/" + id + "/imagens")
				.file(foto("arquivos", PNG)).file(foto("arquivos", PNG))
				.file(foto("miniaturas", PNG_PEQUENO)).file(foto("miniaturas", PNG_PEQUENO))))
				.andExpect(status().isOk()).andExpect(jsonPath("$.imagens.length()").value(2)));
		int segunda = JsonPath.read(com2, "$.imagens[1].id");
		String url = JsonPath.read(com2, "$.imagens[1].url");
		String arquivo = url.substring("/uploads/".length());
		assertThat(r2).hasSize(4);
		assertThat(r2.get("/fotos-de-teste/" + arquivo).bytes()).isEqualTo(PNG);
		assertThat(r2.get("/fotos-de-teste/p/" + arquivo).bytes()).isEqualTo(PNG_PEQUENO);
		assertThat(r2.values()).allMatch(a -> a.tipo().equals("image/png") && a.cache().contains("immutable"));

		mvc.perform(admin(put("/api/admin/produtos/" + id + "/imagens/" + segunda + "/capa"))).andExpect(status().isOk());
		mvc.perform(get("/api/produtos")).andExpect(jsonPath("$.itens[0].imagem").value(url));

		mvc.perform(admin(delete("/api/admin/produtos/" + id + "/imagens/" + segunda)))
				.andExpect(jsonPath("$.imagens.length()").value(1));
		assertThat(r2).hasSize(2).doesNotContainKeys("/fotos-de-teste/" + arquivo, "/fotos-de-teste/p/" + arquivo);
	}

	@Test
	void recusaArquivoQueNaoEFoto() throws Exception {
		int id = JsonPath.read(corpo(criar(produto("Sem foto", true))), "$.id");
		mvc.perform(admin(multipart("/api/admin/produtos/" + id + "/imagens")
				.file(foto("arquivos", PNG)).file(foto("arquivos", "<script>".getBytes()))
				.file(foto("miniaturas", PNG)).file(foto("miniaturas", PNG))))
				.andExpect(status().isBadRequest());
		mvc.perform(admin(multipart("/api/admin/produtos/" + id + "/imagens")
				.file(foto("arquivos", PNG)).file(foto("arquivos", PNG)).file(foto("miniaturas", PNG))))
				.andExpect(status().isBadRequest());
		assertThat(r2).isEmpty();
		mvc.perform(get("/api/produtos/sem-foto")).andExpect(jsonPath("$.imagens.length()").value(0));
	}

	// ---- pedidos ----

	@Test
	void pedidoBaixaEstoqueECancelarDevolve() throws Exception {
		int tamanho = criarERetornarTamanho();
		String pedido = corpo(pedir(tamanho, 3, 45000).andExpect(status().isCreated())
				.andExpect(jsonPath("$.totalCentavos").value(45000)));
		assertThat(estoque(tamanho)).isEqualTo(2);

		int numero = JsonPath.read(pedido, "$.numero");
		mudarStatus(numero, "CANCELADO").andExpect(status().isOk());
		assertThat(estoque(tamanho)).isEqualTo(5);
		mudarStatus(numero, "CANCELADO").andExpect(status().isOk());
		assertThat(estoque(tamanho)).isEqualTo(5);
		mudarStatus(numero, "PAGO").andExpect(status().isConflict());
	}

	@Test
	void pedidoSemEstoqueNaoPassaENaoMexeEmNada() throws Exception {
		int tamanho = criarERetornarTamanho();
		pedir(tamanho, 6, 90000).andExpect(status().isConflict());
		assertThat(estoque(tamanho)).isEqualTo(5);
		assertThat(banco.queryForObject("select count(*) from pedido", Integer.class)).isZero();
	}

	@Test
	void precoVemDoBancoENaoDoNavegador() throws Exception {
		int tamanho = criarERetornarTamanho();
		pedir(tamanho, 1, 1).andExpect(status().isConflict());
		assertThat(estoque(tamanho)).isEqualTo(5);
	}

	@Test
	void acompanhamentoPublicoNaoMostraDadosPessoais() throws Exception {
		int tamanho = criarERetornarTamanho();
		String codigo = JsonPath.read(corpo(pedir(tamanho, 1, 15000)), "$.codigo");
		String publico = corpo(mvc.perform(get("/api/pedidos/" + codigo)).andExpect(status().isOk()));
		assertThat(publico).doesNotContain("Fulano", "fulano@", "11999998888", "Rua das Traves");
		mvc.perform(get("/api/pedidos/1")).andExpect(status().isNotFound());
	}

	@Test
	void removerProdutoPreservaOPedido() throws Exception {
		int tamanho = criarERetornarTamanho();
		int numero = JsonPath.read(corpo(pedir(tamanho, 2, 30000)), "$.numero");
		int produtoId = banco.queryForObject("select produto_id from variacao where id = ?", Integer.class, tamanho);
		mvc.perform(admin(delete("/api/admin/produtos/" + produtoId))).andExpect(status().isNoContent());

		mvc.perform(admin(get("/api/admin/pedidos/" + numero))).andExpect(status().isOk())
				.andExpect(jsonPath("$.itens[0].produtoNome").value("Pedida"))
				.andExpect(jsonPath("$.totalCentavos").value(30000));
		mudarStatus(numero, "CANCELADO").andExpect(status().isOk());
	}

	@Test
	void carrinhoOmiteProdutoForaDoCatalogo() throws Exception {
		int tamanho = criarERetornarTamanho();
		String corpo = "{\"variacaoIds\":[" + tamanho + ",999999]}";
		mvc.perform(post("/api/carrinho").contentType("application/json").content(corpo))
				.andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(1))
				.andExpect(jsonPath("$[0].precoCentavos").value(15000));
	}

	// ---- apoio ----

	private ResultActions login(String email, String senha) throws Exception {
		return mvc.perform(post("/api/auth/login").contentType("application/json")
				.content("{\"email\":\"%s\",\"senha\":\"%s\"}".formatted(email, senha)));
	}

	private <T extends org.springframework.test.web.servlet.request.AbstractMockHttpServletRequestBuilder<?>> T admin(T pedido) {
		pedido.header("Authorization", "Bearer " + token);
		return pedido;
	}

	private ResultActions criar(String json) throws Exception {
		return mvc.perform(admin(post("/api/admin/produtos")).contentType("application/json").content(json));
	}

	private int criarERetornarTamanho() throws Exception {
		return JsonPath.read(corpo(criar(produto("Pedida", true))), "$.tamanhos[0].id");
	}

	private ResultActions pedir(int variacaoId, int quantidade, int total) throws Exception {
		return mvc.perform(post("/api/pedidos").contentType("application/json").content("""
				{"nome":"Fulano de Tal","email":"fulano@exemplo.com","telefone":"(11) 99999-8888","cep":"01001-000",
				 "rua":"Rua das Traves","numero":"1","complemento":null,"bairro":"Centro","cidade":"São Paulo","uf":"SP",
				 "totalEsperadoCentavos":%d,"itens":[{"variacaoId":%d,"quantidade":%d}]}
				""".formatted(total, variacaoId, quantidade)));
	}

	private ResultActions mudarStatus(int numero, String status) throws Exception {
		return mvc.perform(admin(put("/api/admin/pedidos/" + numero + "/status")).contentType("application/json")
				.content("{\"status\":\"" + status + "\"}"));
	}

	private int estoque(int variacaoId) {
		return banco.queryForObject("select estoque from variacao where id = ?", Integer.class, variacaoId);
	}

	private static MockMultipartFile foto(String campo, byte[] bytes) {
		return new MockMultipartFile(campo, "foto.png", "image/png", bytes);
	}

	private static String produto(String nome, boolean ativo) {
		return """
				{"nome":"%s","marca":"Teste","descricao":"","tipo":"LUVA","linha":"INICIANTE","corte":"ROLL","palma":"","protecaoDedos":false,
				 "precoCentavos":15000,"precoPromocionalCentavos":null,"corPrimaria":"#ffffff","corSecundaria":"#000000",
				 "destaque":false,"ativo":%s,"variacoes":[{"tamanho":"8","estoque":5},{"tamanho":"9","estoque":2}]}
				""".formatted(nome, ativo);
	}

	private static String roupa(String nome, String modelo, String cor) {
		return """
				{"nome":"%s","marca":"Teste","modelo":"%s","descricao":"","tipo":"CALCA","linha":"INFANTIL",
				 "palma":"","protecaoDedos":false,"precoCentavos":9990,"precoPromocionalCentavos":null,
				 "corPrimaria":"%s","corSecundaria":"#000000","destaque":false,"ativo":true,
				 "variacoes":[{"tamanho":"GG","estoque":0},{"tamanho":"M","estoque":1},{"tamanho":"P","estoque":1},
				 {"tamanho":"10","estoque":1},{"tamanho":"8","estoque":1}]}
				""".formatted(nome, modelo, cor);
	}

	private static String corpo(ResultActions r) throws Exception {
		return r.andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
	}
}
