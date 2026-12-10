import Image from "next/image";
import Link from "next/link";
import type { Faixa as DadosDaFaixa } from "@/lib/vitrine";
import { Icone } from "./icone";

const GIROS = ["-rotate-8 max-xl:hidden", "-rotate-3 xl:-ml-24", "rotate-6 -ml-20 sm:-ml-24 max-sm:hidden"];

/** Faixa colorida de coleção, com as luvas saindo por cima. */
export function Faixa({ faixa }: { faixa: DadosDaFaixa }) {
  return (
    <section aria-label={faixa.frase} className="pt-16">
      <Link href={`/produtos?${faixa.filtro}`} className="group relative flex h-64 items-end sm:h-78">
        <span aria-hidden="true" className="curva absolute inset-0" style={{ background: faixa.fundo }} />
        <span className="relative z-1 flex flex-col items-start gap-3 pb-10 pl-[clamp(1rem,5vw,4.25rem)] sm:pb-14">
          <span className="titulo text-[clamp(2.25rem,5vw,4.5rem)]">{faixa.titulo}</span>
          <span className="titulo text-lg sm:text-xl">{faixa.frase}</span>
          <span className="titulo flex items-center gap-2 border-b-2 border-tinta pb-1 text-base">
            {faixa.chamada}
            <Icone nome="direita" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
        <span aria-hidden="true" className="absolute right-0 bottom-0 h-[calc(100%+4rem)] w-full overflow-hidden">
          <span className="absolute -right-8 -bottom-[6%] flex h-full items-end sm:right-[4vw] sm:-bottom-[12%]">
            {faixa.luvas.map((src, i) => (
              <span
                key={src}
                className={`relative aspect-square h-[54%] shrink-0 drop-shadow-[0_10px_18px_rgb(0_0_0/0.3)] transition-transform duration-300 group-hover:-translate-y-2 sm:h-[92%] xl:h-[86%] ${GIROS[i]}`}
              >
                <Image src={src} alt="" fill sizes="(min-width: 640px) 376px, 220px" className="object-contain" />
              </span>
            ))}
          </span>
        </span>
      </Link>
    </section>
  );
}
