"use client";

import { useEffect, useState } from "react";
import { buscarFavoritos } from "@/app/(loja)/acoes";
import { useFavoritos } from "@/lib/favoritos";
import type { ProdutoResumo } from "@/lib/tipos";
import { CartaoProduto } from "./cartao-produto";
import { Vazio } from "./vazio";

export function Favoritos() {
  const slugs = useFavoritos();
  const [produtos, setProdutos] = useState<ProdutoResumo[] | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const chave = slugs?.join(",");

  useEffect(() => {
    if (chave === undefined) return;
    let cancelado = false;
    const consulta = chave === "" ? Promise.resolve({ ok: true as const, dados: [] }) : buscarFavoritos(chave.split(","));
    consulta.then((r) => {
      if (cancelado) return;
      if (r.ok) setProdutos(r.dados);
      else setErro(r.falha.mensagem);
    });
    return () => {
      cancelado = true;
    };
  }, [chave]);

  if (erro) {
    return (
      <div className="largura pt-8">
        <p role="alert" className="bg-erro-fundo p-5 text-erro">
          {erro}
        </p>
      </div>
    );
  }
  if (!produtos) return <p className="largura pt-8 text-cinza">Carregando seus favoritos…</p>;
  if (produtos.length === 0) {
    return <Vazio inicio="Nenhum produto" destaque="guardado" frase="Na página do produto, toque em “Salvar nos favoritos” para ele aparecer aqui." />;
  }
  return (
    <ul className="largura-vitrine grid grid-cols-2 gap-x-4 gap-y-14 pt-8 sm:grid-cols-3 sm:gap-x-5.5 lg:grid-cols-4 xl:grid-cols-5">
      {produtos.map((p) => (
        <li key={p.slug}>
          <CartaoProduto produto={p} sizes="(min-width: 1280px) 210px, (min-width: 640px) 33vw, 50vw" />
        </li>
      ))}
    </ul>
  );
}
