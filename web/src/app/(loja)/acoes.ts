"use server";

import { updateTag } from "next/cache";
import { api, apiOuNada, CATALOGO, comoFalha } from "@/lib/api";
import type { ItemGuardado } from "@/lib/carrinho";
import type { Falha, ItemCarrinho, PedidoPublico, ProdutoDetalhe, ProdutoResumo } from "@/lib/tipos";

type Resultado<T> = { ok: true; dados: T } | { ok: false; falha: Falha };

export async function conferirCarrinho(variacaoIds: number[]): Promise<Resultado<ItemCarrinho[]>> {
  try {
    return { ok: true, dados: await api<ItemCarrinho[]>("/api/carrinho", { metodo: "POST", corpo: { variacaoIds } }) };
  } catch (e) {
    return { ok: false, falha: comoFalha(e) };
  }
}

/** Só devolve os que continuam na loja. */
export async function buscarFavoritos(slugs: string[]): Promise<Resultado<ProdutoResumo[]>> {
  try {
    const produtos = await Promise.all(
      slugs.slice(0, 60).map((slug) => apiOuNada<ProdutoDetalhe>(`/api/produtos/${encodeURIComponent(slug)}`, { guardar: true })),
    );
    return {
      ok: true,
      dados: produtos.flatMap((p) => (p ? [{ ...p, imagem: p.imagens[0] ?? null }] : [])),
    };
  } catch (e) {
    return { ok: false, falha: comoFalha(e) };
  }
}

const CAMPOS = ["nome", "email", "telefone", "cep", "rua", "numero", "complemento", "bairro", "cidade", "uf"];

export async function finalizarPedido(
  formulario: FormData,
  itens: ItemGuardado[],
  totalEsperadoCentavos: number,
): Promise<Resultado<PedidoPublico>> {
  const cliente = Object.fromEntries(CAMPOS.map((c) => [c, String(formulario.get(c) ?? "").trim()]));
  try {
    const corpo = { ...cliente, itens, totalEsperadoCentavos };
    const pedido = await api<PedidoPublico>("/api/pedidos", { metodo: "POST", corpo });
    // A compra mexeu no estoque.
    updateTag(CATALOGO);
    return { ok: true, dados: pedido };
  } catch (e) {
    return { ok: false, falha: comoFalha(e) };
  }
}
