"use client";

import { useEffect, useState } from "react";
import { AVISOS } from "@/lib/loja";
import { Icone } from "./icone";

/** Barra preta com frases que se revezam. */
export function Avisos() {
  const [atual, setAtual] = useState(0);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    if (parado || AVISOS.length < 2) return;
    const troca = setInterval(() => setAtual((i) => (i + 1) % AVISOS.length), 5000);
    return () => clearInterval(troca);
  }, [parado]);

  if (AVISOS.length === 0) return null;

  function andar(passo: number) {
    setParado(true);
    setAtual((i) => (i + passo + AVISOS.length) % AVISOS.length);
  }

  return (
    <aside
      aria-label="Avisos"
      className="bg-tinta text-cal"
      onMouseEnter={() => setParado(true)}
      onMouseLeave={() => setParado(false)}
    >
      <div className="mx-auto flex h-7.5 max-w-170 items-center justify-between">
        <button type="button" aria-label="Aviso anterior" onClick={() => andar(-1)} className="grid h-full w-10 place-items-center text-cal/60 hover:text-limao">
          <Icone nome="esquerda" className="size-4" />
        </button>
        <p className="largo truncate text-[0.6875rem] tracking-wider">{AVISOS[atual]}</p>
        <button type="button" aria-label="Próximo aviso" onClick={() => andar(1)} className="grid h-full w-10 place-items-center text-cal/60 hover:text-limao">
          <Icone nome="direita" className="size-4" />
        </button>
      </div>
    </aside>
  );
}
