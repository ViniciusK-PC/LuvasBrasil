package br.com.loja.api.pedido;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

record ItemRequest(@NotNull Long variacaoId, @Min(1) @Max(99) int quantidade) {
}
