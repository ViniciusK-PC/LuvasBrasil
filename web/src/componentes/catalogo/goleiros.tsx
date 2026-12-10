import Image from "next/image";
import { GOLEIROS } from "@/lib/goleiros";
import { TituloDaParte } from "./pecas";

/** Os atletas que jogam de N1. */
export function Goleiros() {
  return (
    <section id="goleiros" data-parte="goleiros" aria-labelledby="titulo-goleiros" className="flex scroll-mt-22 flex-col gap-8 lg:scroll-mt-26">
      <TituloDaParte id="titulo-goleiros" titulo="Goleiros profissionais" frase="O Time N1 Pro, os atletas da N1 Goalkeeper na temporada 2026." />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-6">
        {GOLEIROS.map(([foto, nome, clube]) => (
          <li key={foto} className="flex flex-col border border-risco bg-cal">
            <span className="relative block aspect-4/5 bg-neblina">
              <Image
                src={`/n1/goleiros/${foto}.webp`}
                alt=""
                fill
                sizes="(min-width: 80rem) 15vw, (min-width: 48rem) 23vw, (min-width: 40rem) 31vw, 46vw"
                className="object-cover"
              />
            </span>
            <span className="titulo px-3 pt-3 text-lg sm:px-4">{nome}</span>
            <span className="px-3 pt-1 pb-3 text-sm text-cinza sm:px-4">{clube}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
