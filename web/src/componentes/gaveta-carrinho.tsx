"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { aoAbrirCarrinho, mudarQuantidade, remover } from "@/lib/carrinho";
import { dinheiro } from "@/lib/formato";
import { precoNoPix, TEM_PIX } from "@/lib/preco";
import { Dialogo } from "./dialogo";
import { Foto } from "./foto";
import { Icone } from "./icone";
import { Quantidade } from "./quantidade";
import { useCarrinhoConferido } from "./use-carrinho-conferido";

/** Carrinho que desliza da direita quando algo é adicionado ou quando se clica no ícone. */
export function GavetaCarrinho() {
  const [aberta, setAberta] = useState(false);
  useEffect(() => aoAbrirCarrinho(() => setAberta(true)), []);
  const fechar = () => setAberta(false);

  return (
    <Dialogo
      aberto={aberta}
      aoFechar={fechar}
      rotulo="Carrinho"
      className="gaveta-direita ml-auto h-dvh w-[min(100vw,27rem)] bg-cal text-tinta"
    >
      <Conteudo fechar={fechar} />
    </Dialogo>
  );
}

function Conteudo({ fechar }: { fechar: () => void }) {
  const { linhas, total, avisos, erro } = useCarrinhoConferido();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between bg-tinta py-2 pr-2 pl-5 text-cal">
        <h2 className="titulo text-xl">Seu carrinho</h2>
        <button type="button" aria-label="Fechar carrinho" onClick={fechar} className="grid size-11 place-items-center hover:text-limao">
          <Icone nome="fechar" className="size-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5">
        {erro && (
          <p role="alert" className="my-5 bg-erro-fundo p-4 text-erro">
            {erro}
          </p>
        )}
        {!erro && !linhas && <p className="py-6 text-cinza">Carregando o carrinho…</p>}
        {avisos.length > 0 && (
          <ul role="status" className="my-5 flex flex-col gap-1 bg-limao p-4">
            {avisos.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        )}
        {linhas?.length === 0 && (
          <div className="flex flex-col items-start gap-5 py-8">
            <p className="titulo text-2xl">Ainda não tem nada aqui.</p>
            <Link href="/produtos" onClick={fechar} className="botao">
              Ver produtos
            </Link>
          </div>
        )}
        <ul>
          {linhas?.map((l) => (
            <li key={l.variacaoId} className="flex gap-4 border-b border-risco py-4">
              <div className="relative h-24 w-20 shrink-0 bg-neblina">
                <Foto src={l.imagem} nome={l.nome} categoria={l.categoria} cor1={l.corPrimaria} cor2={l.corSecundaria} sizes="80px" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="titulo text-base">
                  <Link href={`/produtos/${l.slug}`} onClick={fechar} className="hover:underline">
                    {l.nome}
                  </Link>
                </p>
                <p className="text-sm text-cinza">Tamanho {l.tamanho}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Quantidade valor={l.quantidade} maximo={l.estoque} aoMudar={(q) => mudarQuantidade(l.variacaoId, q)} />
                  <p className="font-bold tabular-nums">{dinheiro(l.precoCentavos * l.quantidade)}</p>
                </div>
                <button type="button" className="link min-h-9 self-start text-sm text-cinza" onClick={() => remover(l.variacaoId)}>
                  Tirar<span className="sr-only"> {l.nome}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {linhas && linhas.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-risco p-5">
          <p className="flex items-baseline justify-between">
            Total
            <span className="titulo text-2xl tabular-nums">{dinheiro(total)}</span>
          </p>
          {TEM_PIX && (
            <p className="bg-limao px-3 py-2 text-center text-sm">
              ou <strong>{dinheiro(precoNoPix(total))}</strong> no Pix
            </p>
          )}
          <Link href="/finalizar" onClick={fechar} className="botao min-h-14">
            Finalizar compra
          </Link>
          <Link href="/carrinho" onClick={fechar} className="botao-linha">
            Ver carrinho
          </Link>
        </div>
      )}
    </div>
  );
}
