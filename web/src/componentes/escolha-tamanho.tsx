"use client";

import { useId } from "react";
import type { Tamanho } from "@/lib/tipos";

type Props = { tamanhos: Tamanho[]; escolhido: number | null; aoEscolher: (id: number) => void; erro?: boolean };

/** Botões pretos de tamanho. */
export function EscolhaTamanho({ tamanhos, escolhido, aoEscolher, erro }: Props) {
  const nome = useId();
  const atual = tamanhos.find((t) => t.id === escolhido);

  return (
    <fieldset>
      <legend className={`pb-3 text-sm font-bold uppercase ${erro ? "text-erro" : ""}`}>
        {erro ? "Escolha um tamanho para continuar" : atual ? `Tamanho ${atual.tamanho}` : "Atenção! Selecione seu tamanho"}
      </legend>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-3">
        {tamanhos.map((t) => (
          <label key={t.id} className={t.estoque === 0 ? "cursor-not-allowed!" : undefined}>
            <input
              type="radio"
              name={nome}
              value={t.id}
              checked={t.id === escolhido}
              disabled={t.estoque === 0}
              onChange={() => aoEscolher(t.id)}
              className="peer sr-only"
            />
            <span className="grid h-12 place-items-center border-2 border-tinta bg-tinta text-cal tabular-nums transition-colors peer-checked:bg-limao peer-checked:font-bold peer-checked:text-tinta peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tinta peer-disabled:border-risco peer-disabled:bg-transparent peer-disabled:text-cinza peer-disabled:line-through peer-enabled:hover:bg-fio peer-checked:hover:bg-limao">
              {t.tamanho}
            </span>
            {t.estoque === 0 && <span className="sr-only"> esgotado</span>}
          </label>
        ))}
      </div>
      {atual && atual.estoque <= 3 && (
        <p className="pt-3 text-sm font-bold text-verde">
          {atual.estoque === 1 ? "Resta 1 unidade" : `Restam ${atual.estoque} unidades`} neste tamanho.
        </p>
      )}
    </fieldset>
  );
}
