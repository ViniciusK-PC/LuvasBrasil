"use client";

import { useState, type ReactNode } from "react";
import { Dialogo } from "./dialogo";
import { Icone } from "./icone";

type Props = { total: number; ativos: number; filtros: ReactNode; ordenar: ReactNode; children: ReactNode };

const GRADES: Record<number, string> = {
  1: "grid-cols-1 max-w-sm mx-auto",
  2: "grid-cols-2",
  3: "grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

/** Barra de ferramentas, filtros e grade de produtos. */
export function AreaDoCatalogo({ total, ativos, filtros, ordenar, children }: Props) {
  const [colunas, setColunas] = useState<number | null>(null);
  const [janela, setJanela] = useState(false);

  const grade = (n: number, padrao: boolean) => (
    <button
      key={n}
      type="button"
      aria-label={n === 1 ? "Um produto por linha" : `${n} produtos por linha`}
      aria-pressed={colunas === n || (colunas === null && padrao)}
      onClick={() => setColunas(n)}
      className="group relative grid h-full w-9 place-items-center text-prata after:absolute after:inset-x-2 after:bottom-0 after:h-1 aria-pressed:text-tinta aria-pressed:after:bg-limao"
    >
      <span className={`grid gap-0.5 ${["", "grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4"][n]}`}>
        {Array.from({ length: n * Math.min(n, 3) }, (_, i) => (
          <span key={i} className={`bg-current ${n === 1 ? "size-4.5" : n === 2 ? "size-2" : "size-1.25"}`} />
        ))}
      </span>
    </button>
  );

  return (
    <>
      <div className="sticky top-16 z-20 border-y border-risco bg-cal lg:top-18">
        <div className="flex h-14 items-stretch justify-between lg:largura">
          <button type="button" onClick={() => setJanela(true)} className="flex-1 bg-tinta px-4 text-xs font-bold tracking-widest text-limao uppercase lg:hidden">
            Filtrar{ativos > 0 && ` (${ativos})`}
          </button>
          <div className="hidden items-stretch border-r border-risco pr-6 lg:flex">
            {grade(2, false)}
            {grade(3, true)}
            {grade(4, false)}
          </div>
          <p className="etiqueta hidden items-center gap-2 tracking-[0.12em] text-cinza before:size-2 before:bg-limao lg:flex">
            <span className="titulo text-lg text-tinta">{total}</span>
            {total === 1 ? "produto disponível" : "produtos disponíveis"}
          </p>
          <div className="flex items-stretch border-risco lg:border-l lg:pl-6">{ordenar}</div>
          <div className="flex items-stretch border-l border-risco px-3 lg:hidden">
            {grade(1, false)}
            {grade(2, true)}
          </div>
        </div>
      </div>

      <div className="largura grid gap-x-12 pt-10 lg:grid-cols-[15rem_1fr]">
        <aside aria-label="Filtros" className="hidden lg:block">
          {filtros}
        </aside>
        <ul className={`grid content-start gap-x-4 gap-y-14 sm:gap-x-6 lg:gap-x-12 ${GRADES[colunas ?? 3]}`}>{children}</ul>
      </div>

      <Dialogo
        aberto={janela}
        aoFechar={() => setJanela(false)}
        rotulo="Filtros"
        className="gaveta-esquerda h-dvh w-[min(92vw,22rem)] bg-cal text-tinta"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between bg-tinta py-2 pr-2 pl-5 text-cal">
            <p className="titulo text-xl">Filtrar</p>
            <button type="button" aria-label="Fechar filtros" onClick={() => setJanela(false)} className="grid size-11 place-items-center">
              <Icone nome="fechar" className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{filtros}</div>
          <div className="border-t border-risco p-5">
            <button type="button" onClick={() => setJanela(false)} className="botao w-full">
              {total === 1 ? "Ver 1 produto" : `Ver ${total} produtos`}
            </button>
          </div>
        </div>
      </Dialogo>
    </>
  );
}
