"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CAMPANHA } from "@/lib/loja";
import { Icone } from "./icone";

const SEGUNDO = 1000;
const MINUTO = 60 * SEGUNDO;
const HORA = 60 * MINUTO;
const DIA = 24 * HORA;

/** Barra verde-limão do topo, com contagem regressiva. */
export function Campanha() {
  const [restante, setRestante] = useState<number | null>(null);

  useEffect(() => {
    if (!CAMPANHA) return;
    const fim = Date.parse(CAMPANHA.fim);
    const contar = () => setRestante(fim - Date.now());
    contar();
    const relogio = setInterval(contar, SEGUNDO);
    return () => clearInterval(relogio);
  }, []);

  if (!CAMPANHA || (restante !== null && restante <= 0)) return null;

  const partes =
    restante === null
      ? ["--", "--", "--", "--"]
      : [restante / DIA, (restante % DIA) / HORA, (restante % HORA) / MINUTO, (restante % MINUTO) / SEGUNDO].map((n) =>
          String(Math.floor(n)).padStart(2, "0"),
        );

  return (
    <aside aria-label="Campanha" className="bg-linear-to-b from-limao to-limao-fechado">
      <div className="largura flex min-h-16 items-center justify-between gap-4 py-2 lg:min-h-18">
        <div className="flex min-w-0 items-center gap-3">
          <Icone nome="presente" className="hidden size-7 sm:block" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="largo text-base sm:text-xl lg:text-2xl">{CAMPANHA.titulo}</p>
            <p className="hidden text-xs font-bold tracking-wide sm:block">{CAMPANHA.frase}</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <p className="hidden font-largo text-xs font-bold uppercase md:block">{CAMPANHA.rotulo}</p>
          <ul className="flex gap-1.5" aria-label={CAMPANHA.rotulo}>
            {["dias", "horas", "min", "seg"].map((nome, i) => (
              <li key={nome} className="flex w-10 flex-col items-center gap-1 bg-tinta pt-2 pb-1.5 sm:w-13">
                <span className="largo text-base text-limao tabular-nums sm:text-xl">{partes[i]}</span>
                <span className="text-[0.5625rem] leading-none font-bold tracking-wide text-cal uppercase">{nome}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={CAMPANHA.href}
          className="largo hidden min-h-13 items-center gap-2 bg-tinta px-6 text-sm text-limao hover:bg-cal hover:text-tinta lg:inline-flex"
        >
          {CAMPANHA.botao}
          <Icone nome="direita" className="size-4" />
        </Link>
      </div>
    </aside>
  );
}
