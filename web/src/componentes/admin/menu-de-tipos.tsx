import Link from "next/link";
import { CATEGORIAS, TIPOS, tiposDe } from "@/lib/rotulos";
import type { Categoria, Tipo } from "@/lib/tipos";

type Props = {
  totais: Partial<Record<Tipo, number>>;
  /** O que está aberto na lista; null no resultado de uma busca. */
  atual: Tipo | "TODOS" | null;
};

/** Menu que separa os produtos do painel: ao lado da lista no computador; no celular, uma fila que desliza em cima dela. */
export function MenuDeTipos({ totais, atual }: Props) {
  const tudo = Object.values(totais).reduce((soma, n) => soma + n, 0);

  return (
    <nav aria-label="Tipos de produto" className="sem-barra relative -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:w-60 lg:shrink-0 lg:flex-col lg:gap-4 lg:overflow-visible lg:px-0">
      {(Object.keys(CATEGORIAS) as Categoria[]).map((categoria) => {
        const tipos = tiposDe(categoria).filter((tipo) => totais[tipo] || tipo === atual);
        if (tipos.length === 0) return null;
        return (
          <section key={categoria} aria-label={CATEGORIAS[categoria]} className="contents lg:flex lg:flex-col lg:gap-1">
            {tipos.length > 1 && <h2 className="etiqueta pb-1 text-cinza max-lg:hidden">{CATEGORIAS[categoria]}</h2>}
            <ul className="contents lg:flex lg:flex-col lg:gap-1">
              {tipos.map((tipo) => (
                <li key={tipo}>
                  <Opcao href={`/admin?tipo=${tipo}`} nome={TIPOS[tipo].nome} total={totais[tipo] ?? 0} aberta={tipo === atual} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <div className="lg:border-t lg:border-risco lg:pt-4">
        <Opcao href="/admin?tipo=TODOS" nome="Ver todos juntos" total={tudo} aberta={atual === "TODOS"} />
      </div>
    </nav>
  );
}

function Opcao({ href, nome, total, aberta }: { href: string; nome: string; total: number; aberta: boolean }) {
  return (
    <Link
      href={href}
      aria-current={aberta ? "page" : undefined}
      className="group flex min-h-11 items-center justify-between gap-3 bg-neblina px-4 font-medium whitespace-nowrap hover:bg-risco aria-[current]:bg-tinta aria-[current]:text-cal"
    >
      {nome}
      <span className="text-sm text-cinza tabular-nums group-aria-[current]:text-limao">
        {total}
        <span className="sr-only"> {total === 1 ? "produto" : "produtos"}</span>
      </span>
    </Link>
  );
}
