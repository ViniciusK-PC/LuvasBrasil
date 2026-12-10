"use client";

import Link from "next/link";
import { useState } from "react";
import { abrirCarrinho, adicionar } from "@/lib/carrinho";
import { tamanhoUnico } from "@/lib/tamanho";
import type { ProdutoResumo } from "@/lib/tipos";
import { CompraRapida } from "./compra-rapida";

type Props = { produto: ProdutoResumo; situacao: "Esgotado" | "Últimas unidades" | "Em estoque" };

/** Tamanhos e botões do cartão. Sem tamanho escolhido, "Adicionar" abre a compra rápida. */
export function AcoesDoCartao({ produto: p, situacao }: Props) {
  const [tamanho, setTamanho] = useState<number | null>(tamanhoUnico(p.tamanhos));
  const [janela, setJanela] = useState(false);
  const esgotado = situacao === "Esgotado";

  function aoAdicionar() {
    const escolhido = p.tamanhos.find((t) => t.id === tamanho);
    if (!escolhido) {
      setJanela(true);
      return;
    }
    adicionar(escolhido.id, 1, escolhido.estoque);
    abrirCarrinho();
  }

  return (
    <div className="flex w-full flex-col items-center">
      <div role="group" aria-label={`Tamanhos de ${p.nome}`} className="flex flex-wrap justify-center gap-1.25 py-3.5 max-sm:gap-1">
        {p.tamanhos.map((t) => (
          <button
            key={t.id}
            type="button"
            disabled={t.estoque === 0}
            aria-pressed={t.id === tamanho}
            aria-label={t.estoque === 0 ? `Tamanho ${t.tamanho}, esgotado` : `Tamanho ${t.tamanho}`}
            onClick={() => setTamanho(t.id === tamanho ? null : t.id)}
            className="grid h-7 min-w-7 place-items-center border border-tinta px-1 text-xs max-sm:min-w-6.5 max-sm:px-0.5 font-bold tabular-nums hover:bg-neblina disabled:border-risco disabled:text-cinza disabled:line-through disabled:hover:bg-transparent aria-pressed:bg-tinta aria-pressed:text-limao"
          >
            {t.tamanho}
          </button>
        ))}
      </div>
      <p className={`pb-3.5 text-xs font-bold tracking-wide uppercase ${esgotado ? "text-cinza" : "text-verde"}`}>{situacao}</p>
      <Link href={`/produtos/${p.slug}`} className="botao min-h-9 w-full px-2 py-1 text-xs">
        {esgotado ? "Ver produto" : "Comprar"}
        <span className="sr-only"> {p.nome}</span>
      </Link>
      <button type="button" disabled={esgotado} onClick={aoAdicionar} className="botao-linha mt-1.5 min-h-8 w-full px-1 py-1 text-[0.6875rem]">
        Adicionar ao carrinho
      </button>
      <CompraRapida produto={p} aberta={janela} aoFechar={() => setJanela(false)} />
    </div>
  );
}
