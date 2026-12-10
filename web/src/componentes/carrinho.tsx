"use client";

import Link from "next/link";
import { mudarQuantidade, remover } from "@/lib/carrinho";
import { dinheiro } from "@/lib/formato";
import { precoNoPix, TEM_PIX } from "@/lib/preco";
import { Foto } from "./foto";
import { Quantidade } from "./quantidade";
import { Vazio } from "./vazio";
import { useCarrinhoConferido } from "./use-carrinho-conferido";

export function Carrinho() {
  const { linhas, total, avisos, erro } = useCarrinhoConferido();

  if (erro) return <p role="alert" className=" bg-erro-fundo p-5 text-erro">{erro}</p>;
  if (!linhas) return <p className="text-cinza">Carregando o carrinho…</p>;

  return (
    <div className="flex flex-col gap-6">
      {avisos.length > 0 && (
        <ul role="status" className="flex flex-col gap-1 bg-limao p-4">
          {avisos.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      )}

      {linhas.length === 0 ? (
        <Vazio inicio="Seu carrinho está" destaque="vazio" frase="Escolha seus produtos e volte aqui para finalizar." />
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
          <ul className="border-t-2 border-tinta">
            {linhas.map((l) => (
              <li key={l.variacaoId} className="flex gap-4 border-b border-risco py-5 sm:gap-6">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-neblina">
                  <Foto src={l.imagem} nome={l.nome} categoria={l.categoria} cor1={l.corPrimaria} cor2={l.corSecundaria} sizes="96px" />
                </div>
                <div className="flex flex-1 flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div>
                    <p className="titulo text-xl">
                      <Link href={`/produtos/${l.slug}`} className="hover:underline">
                        {l.nome}
                      </Link>
                    </p>
                    <p className="pt-1 text-cinza">Tamanho {l.tamanho}</p>
                    <p className="pt-2 font-bold tabular-nums">{dinheiro(l.precoCentavos * l.quantidade)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Quantidade valor={l.quantidade} maximo={l.estoque} aoMudar={(q) => mudarQuantidade(l.variacaoId, q)} />
                    <button type="button" className="link min-h-11" onClick={() => remover(l.variacaoId)}>
                      Tirar<span className="sr-only"> {l.nome}</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="flex flex-col gap-4 border-t-4 border-limao bg-neblina p-6" aria-label="Resumo">
            <p className="flex items-baseline justify-between">
              Total
              <span className="titulo text-3xl tabular-nums">{dinheiro(total)}</span>
            </p>
            {TEM_PIX && (
              <p className="bg-limao px-3 py-2 text-center">
                ou <strong className="tabular-nums">{dinheiro(precoNoPix(total))}</strong> no Pix
              </p>
            )}
            <p className="text-sm text-cinza">O frete é combinado depois do pedido.</p>
            <Link href="/finalizar" className="botao">
              Finalizar pedido
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
