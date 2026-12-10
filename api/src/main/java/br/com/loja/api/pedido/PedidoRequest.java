package br.com.loja.api.pedido;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

record PedidoRequest(
		@NotBlank(message = "Informe seu nome") @Size(max = 120, message = "Use até 120 caracteres") String nome,
		@NotBlank(message = "Informe seu e-mail") @Email(message = "E-mail inválido") @Size(max = 160, message = "Use até 160 caracteres") String email,
		@NotNull(message = "Informe seu telefone") @Pattern(regexp = "\\D*(\\d\\D*){10,11}", message = "Informe o telefone com DDD") @Size(max = 20, message = "Telefone inválido") String telefone,
		@NotNull(message = "Informe o CEP") @Pattern(regexp = "\\d{5}-?\\d{3}", message = "O CEP tem 8 números") String cep,
		@NotBlank(message = "Informe a rua") @Size(max = 160, message = "Use até 160 caracteres") String rua,
		@NotBlank(message = "Informe o número") @Size(max = 10, message = "Use até 10 caracteres") String numero,
		@Size(max = 80, message = "Use até 80 caracteres") String complemento,
		@NotBlank(message = "Informe o bairro") @Size(max = 80, message = "Use até 80 caracteres") String bairro,
		@NotBlank(message = "Informe a cidade") @Size(max = 80, message = "Use até 80 caracteres") String cidade,
		@NotNull(message = "Escolha o estado") @Pattern(regexp = "[A-Za-z]{2}", message = "Escolha o estado") String uf,
		@NotNull Integer totalEsperadoCentavos,
		@NotEmpty(message = "O carrinho está vazio") @Size(max = 50) List<@Valid ItemRequest> itens) {
}
