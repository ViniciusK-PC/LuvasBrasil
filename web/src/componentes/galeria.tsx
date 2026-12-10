import type { Categoria } from "@/lib/tipos";
import { SemFoto } from "./foto";
import { FotoDoProduto } from "./foto-do-produto";
import { Luva } from "./luva";

type Props = { imagens: string[]; nome: string; categoria: Categoria; cor1: string; cor2: string; selo: string | null };

/** Fotos em duas colunas no computador; no celular, deslizam para o lado. */
export function Galeria({ imagens, nome, categoria, cor1, cor2, selo }: Props) {
  const quadros =
    imagens.length > 0
      ? imagens.map((src, i) => (
          <FotoDoProduto
            key={src}
            src={src}
            alt={imagens.length > 1 ? `${nome}, foto ${i + 1}` : nome}
            fill
            sizes="(min-width: 1024px) 30vw, 85vw"
            preload={i === 0}
            className="object-contain"
          />
        ))
      : categoria !== "LUVAS"
      ? [<SemFoto key="vazia" />]
      : [
          <Luva key="par" cor1={cor1} cor2={cor2} titulo={nome} className="absolute inset-0 size-full" />,
          <span key="dorso" className="absolute inset-0 bg-linear-to-br from-fio to-tinta">
            <Luva vista="dorso" cor1={cor1} cor2={cor2} className="absolute top-[6%] left-[-4%] h-[135%] w-[108%] rotate-12" />
          </span>,
          <span key="palma" className="absolute inset-0 bg-limao">
            <Luva vista="palma" cor1={cor1} cor2={cor2} className="absolute inset-0 size-full p-[8%]" />
          </span>,
          <span key="punho" className="absolute inset-0 bg-neblina">
            <Luva vista="dorso" cor1={cor1} cor2={cor2} className="absolute bottom-[4%] left-[-30%] h-[190%] w-[160%] -rotate-6" />
          </span>,
        ];

  return (
    <ul
      className={`sem-barra -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 lg:mx-0 lg:grid lg:gap-7.5 lg:overflow-visible lg:px-0 ${quadros.length > 1 ? "lg:grid-cols-2" : ""}`}
    >
      {quadros.map((quadro, i) => (
        <li key={i} className={`relative aspect-5/6 shrink-0 snap-center overflow-hidden lg:w-auto ${quadros.length > 1 ? "w-[84%]" : "w-full"}`}>
          {quadro}
          {i === 0 && selo && <span className="titulo absolute top-3 left-3 bg-tinta px-2.5 py-1.5 text-base text-limao">{selo}</span>}
        </li>
      ))}
    </ul>
  );
}
