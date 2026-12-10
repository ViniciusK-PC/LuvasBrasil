import Link from "next/link";
import type { ReactNode } from "react";
import type { Ficha, Medidas } from "@/lib/catalogo";
import type { ProdutoResumo } from "@/lib/tipos";
import { Foto } from "../foto";

/** Título das partes do catálogo. */
export function TituloDaParte({ id, titulo, frase }: { id: string; titulo: string; frase: string }) {
  return (
    <div className="border-l-6 border-limao pl-4">
      <h2 id={id} className="titulo text-3xl sm:text-4xl">
        {titulo}
      </h2>
      <p className="pt-2 text-cinza">{frase}</p>
    </div>
  );
}

export function Grade({ children }: { children: ReactNode }) {
  return <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 2xl:grid-cols-5">{children}</ul>;
}

const TAMANHO_DA_FOTO = "(min-width: 96rem) 18rem, (min-width: 64rem) 23vw, (min-width: 40rem) 31vw, 46vw";

/** Cartão sem preço: leva para a página do produto. */
export function CartaoDoCatalogo({ produto: p, detalhe }: { produto: ProdutoResumo; detalhe?: string }) {
  return (
    <li>
      <Link href={`/produtos/${p.slug}`} className="group flex h-full flex-col border border-risco bg-cal hover:border-tinta">
        <FotoDoCatalogo produto={p} sizes={TAMANHO_DA_FOTO} className="aspect-square" />
        <span className="flex flex-1 flex-col gap-1.5 border-t border-risco p-3 sm:p-4">
          <span className="titulo text-base leading-tight! group-hover:underline sm:text-lg">{p.nome}</span>
          {detalhe && <span className="text-sm text-cinza">{detalhe}</span>}
        </span>
      </Link>
    </li>
  );
}

export function FotoDoCatalogo({ produto: p, sizes, className }: { produto: ProdutoResumo; sizes: string; className: string }) {
  return (
    <span className={`relative block overflow-hidden bg-cal ${className}`}>
      <span className="absolute inset-0 transition-transform duration-300 group-hover:scale-105">
        <Foto src={p.imagem} nome="" categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} sizes={sizes} />
      </span>
    </span>
  );
}

export function FichaTecnica({ itens }: { itens: Ficha }) {
  return (
    <dl>
      {itens.map(([rotulo, valor]) => (
        <div key={rotulo} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-risco py-2 text-sm first:border-t">
          <dt className="text-cinza">{rotulo}</dt>
          <dd className="font-medium">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TabelaDeTamanho({ titulo, colunas, linhas }: Medidas) {
  return (
    <div className="min-w-0 overflow-x-auto">
      <table className="w-full text-left text-sm tabular-nums">
        <caption className="pb-2.5 text-left font-bold">
          {titulo} <span className="font-normal text-cinza">(em cm)</span>
        </caption>
        <thead>
          <tr className="bg-neblina">
            {["Tamanho", ...colunas].map((c) => (
              <th key={c} scope="col" className="px-2.5 py-2 text-xs sm:text-sm">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map(([tamanho, ...medidas]) => (
            <tr key={tamanho} className="border-b border-risco">
              <th scope="row" className="px-2.5 py-2">
                {tamanho}
              </th>
              {medidas.map((m, i) => (
                <td key={i} className="px-2.5 py-2">
                  {m}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
