"use client";

import { useEffect, useState } from "react";
import { conferirCarrinho } from "@/app/(loja)/acoes";
import { mudarQuantidade, remover, useCarrinho } from "@/lib/carrinho";
import type { ItemCarrinho } from "@/lib/tipos";

export type LinhaCarrinho = ItemCarrinho & { quantidade: number };

/** Carrinho com preço e estoque atuais. Ajusta o que mudou desde que o cliente escolheu e avisa. */
export function useCarrinhoConferido() {
  const guardados = useCarrinho();
  const [produtos, setProdutos] = useState<Map<number, ItemCarrinho> | null>(null);
  const [avisos, setAvisos] = useState<string[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  const ids = guardados?.map((i) => i.variacaoId).sort((a, b) => a - b).join(",");

  useEffect(() => {
    if (ids === undefined) return;
    let cancelado = false;
    const lista = ids === "" ? [] : ids.split(",").map(Number);

    const consulta = lista.length > 0 ? conferirCarrinho(lista) : Promise.resolve({ ok: true as const, dados: [] });
    consulta.then((r) => {
      if (cancelado) return;
      if (!r.ok) {
        setErro(r.falha.mensagem);
        return;
      }
      const mapa = new Map(r.dados.map((p) => [p.variacaoId, p]));
      const novos: string[] = [];
      for (const { variacaoId, quantidade } of guardados ?? []) {
        const produto = mapa.get(variacaoId);
        if (!produto) {
          novos.push("Um produto saiu do catálogo e foi retirado do carrinho.");
          remover(variacaoId);
        } else if (produto.estoque === 0) {
          novos.push(`${produto.nome} no tamanho ${produto.tamanho} esgotou e saiu do carrinho.`);
          remover(variacaoId);
        } else if (quantidade > produto.estoque) {
          novos.push(`Só temos ${produto.estoque} de ${produto.nome} no tamanho ${produto.tamanho}. Ajustamos a quantidade.`);
          mudarQuantidade(variacaoId, produto.estoque);
        }
      }
      setErro(null);
      setProdutos(mapa);
      if (novos.length > 0) setAvisos((antes) => [...antes, ...novos]);
    });
    return () => {
      cancelado = true;
    };
    // Consulta de novo só quando entra ou sai produto; mudar a quantidade não precisa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);

  const linhas: LinhaCarrinho[] | null =
    guardados && produtos
      ? guardados.flatMap(({ variacaoId, quantidade }) => {
          const produto = produtos.get(variacaoId);
          return produto ? [{ ...produto, quantidade }] : [];
        })
      : null;
  const total = linhas?.reduce((soma, l) => soma + l.precoCentavos * l.quantidade, 0) ?? 0;

  return { linhas, total, avisos, erro };
}
