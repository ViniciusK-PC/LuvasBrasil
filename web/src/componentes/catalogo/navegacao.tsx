"use client";

import { useEffect, useState } from "react";
import { Icone, type NomeDeIcone } from "../icone";

export type Parte = { id: string; nome: string; icone: NomeDeIcone };

/** Barra que acompanha a página e marca a parte do catálogo que está na tela. */
export function NavegacaoDoCatalogo({ partes }: { partes: Parte[] }) {
  const [atual, setAtual] = useState(partes[0].id);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const naTela = entradas.find((e) => e.isIntersecting)?.target as HTMLElement | undefined;
        if (naTela?.dataset.parte) setAtual(naTela.dataset.parte);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-parte]").forEach((e) => observador.observe(e));
    return () => observador.disconnect();
  }, []);

  return (
    <nav aria-label="Partes do catálogo" className="pointer-events-none sticky bottom-0 z-20 px-3 pb-3">
      <ul className="pointer-events-auto mx-auto flex max-w-160 border border-risco bg-cal shadow-[0_0.5rem_2rem_rgb(0_0_0/0.14)]">
        {partes.map(({ id, nome, icone }) => (
          <li key={id} className="min-w-0 flex-1">
            <a
              href={`#${id}`}
              aria-current={id === atual ? "true" : undefined}
              className="flex flex-col items-center gap-1.5 border-t-3 border-transparent pt-2 pb-2.5 text-cinza hover:text-tinta aria-[current]:border-limao aria-[current]:text-tinta"
            >
              <Icone nome={icone} className="size-5.5" />
              <span className="font-titulo text-[0.6875rem] leading-none max-[23rem]:text-[0.5625rem] font-bold uppercase sm:text-xs sm:tracking-wider">{nome}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
