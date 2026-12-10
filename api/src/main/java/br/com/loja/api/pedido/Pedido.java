package br.com.loja.api.pedido;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import br.com.loja.api.produto.Variacao;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;

@Entity
public class Pedido {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	/** Código público e impossível de adivinhar, usado no link de acompanhamento. */
	private String codigo;

	@Enumerated(EnumType.STRING)
	private StatusPedido status;

	private String clienteNome;
	private String clienteEmail;
	private String clienteTelefone;
	private String cep;
	private String rua;
	private String numero;
	private String complemento;
	private String bairro;
	private String cidade;
	private String uf;
	private int totalCentavos;
	private Instant criadoEm;

	@OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
	@OrderBy("id")
	private List<ItemPedido> itens = new ArrayList<>();

	protected Pedido() {
	}

	Pedido(PedidoRequest dados) {
		codigo = UUID.randomUUID().toString();
		status = StatusPedido.AGUARDANDO_PAGAMENTO;
		criadoEm = Instant.now();
		clienteNome = dados.nome().strip();
		clienteEmail = dados.email().strip();
		clienteTelefone = dados.telefone().replaceAll("\\D", "");
		cep = dados.cep().replaceAll("\\D", "");
		rua = dados.rua().strip();
		numero = dados.numero().strip();
		complemento = dados.complemento() == null ? "" : dados.complemento().strip();
		bairro = dados.bairro().strip();
		cidade = dados.cidade().strip();
		uf = dados.uf().toUpperCase();
	}

	void adicionar(Variacao variacao, int quantidade) {
		ItemPedido item = new ItemPedido(this, variacao, quantidade);
		itens.add(item);
		totalCentavos += item.subtotal();
	}

	void setStatus(StatusPedido status) {
		this.status = status;
	}

	Long getId() {
		return id;
	}

	String getCodigo() {
		return codigo;
	}

	StatusPedido getStatus() {
		return status;
	}

	String getClienteNome() {
		return clienteNome;
	}

	String getClienteEmail() {
		return clienteEmail;
	}

	String getClienteTelefone() {
		return clienteTelefone;
	}

	String getCep() {
		return cep;
	}

	String getRua() {
		return rua;
	}

	String getNumero() {
		return numero;
	}

	String getComplemento() {
		return complemento;
	}

	String getBairro() {
		return bairro;
	}

	String getCidade() {
		return cidade;
	}

	String getUf() {
		return uf;
	}

	int getTotalCentavos() {
		return totalCentavos;
	}

	Instant getCriadoEm() {
		return criadoEm;
	}

	List<ItemPedido> getItens() {
		return itens;
	}
}
