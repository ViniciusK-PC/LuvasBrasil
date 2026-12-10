import Image from "next/image";
import Link from "next/link";
import { CORTES, FRASES_DO_CORTE } from "@/lib/rotulos";
import type { Corte } from "@/lib/tipos";
import { Icone } from "./icone";

/** Só os cortes com bastante luva na loja; os outros continuam no filtro do catálogo. */
const CARTOES: Partial<Record<Corte, { etiquetas: string[]; fundo: string; luva: string }>> = {
  FLAT: {
    etiquetas: ["Mais folga", "Ajuste solto"],
    fundo: "linear-gradient(150deg, #2a63d8, #0a1840 85%)",
    luva: "/vitrine/starter-neon.webp",
  },
  NEGATIVO: {
    etiquetas: ["Mais sensível", "Ajuste justo"],
    fundo: "linear-gradient(150deg, #d7281f, #3a0906 85%)",
    luva: "/vitrine/scorpius-venom.webp",
  },
  HIBRIDO: {
    etiquetas: ["Equilibrado", "Ajuste firme"],
    fundo: "linear-gradient(150deg, #7a3fd6, #1d0b3d 85%)",
    luva: "/vitrine/ares-vermelha.webp",
  },
};

/** Seção escura que apresenta os cortes de luva. */
export function Cortes() {
  return (
    <section aria-labelledby="titulo-cortes" className="bg-tinta py-12 text-cal">
      <div className="largura flex flex-col gap-8 sm:px-[clamp(1rem,5vw,4.25rem)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="border-l-6 border-limao pl-4">
            <h2 id="titulo-cortes" className="titulo text-3xl sm:text-4xl">
              Escolha o corte
            </h2>
            <p className="etiqueta pt-2.5 text-limao">O jeito que a luva abraça o dedo</p>
          </div>
          <Link href="/produtos?categoria=LUVAS" className="titulo flex min-h-9.5 items-center gap-3 bg-limao px-4 text-sm text-tinta hover:bg-cal">
            Ver todas as luvas
            <Icone nome="direita" className="size-4" />
          </Link>
        </div>
        <ul className="sem-barra -mx-4 flex snap-x gap-4.5 overflow-x-auto px-4 pt-8 max-lg:-mt-4 lg:mx-0 lg:overflow-visible lg:px-0 lg:pt-20">
          {Object.entries(CARTOES).map(([corte, c]) => (
            <li key={corte} className="w-[66vw] max-w-72 shrink-0 snap-center lg:w-auto lg:max-w-none lg:flex-1">
              <Link href={`/produtos?corte=${corte}`} className="group block bg-[#060606]">
                <span className="relative block h-64 border-b-4 border-limao xl:h-80" style={{ background: c.fundo }}>
                  <span aria-hidden="true" className="titulo contorno absolute inset-x-0 top-3 overflow-hidden text-center text-6xl whitespace-nowrap">
                    {CORTES[corte as Corte]}
                  </span>
                  <span className="absolute inset-x-1 bottom-2 h-[122%] drop-shadow-[0_14px_24px_rgb(0_0_0/0.5)] transition-transform duration-300 group-hover:-translate-y-3">
                    <Image src={c.luva} alt="" fill sizes="(min-width: 1024px) 400px, 66vw" className="object-contain object-bottom" />
                  </span>
                </span>
                <span className="relative flex flex-col items-start gap-1.5 bg-[#060606] p-4">
                  <span className="titulo text-lg">{CORTES[corte as Corte]}</span>
                  <span className="etiqueta text-limao">{FRASES_DO_CORTE[corte as Corte]}</span>
                  <span className="flex flex-wrap gap-1.5 pt-2.5">
                    <span className="etiqueta border border-prata/50 px-2 py-1.75 text-[0.5625rem]">{c.etiquetas[0]}</span>
                    <span className="etiqueta bg-limao px-2 py-1.75 text-[0.5625rem] text-tinta">{c.etiquetas[1]}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
