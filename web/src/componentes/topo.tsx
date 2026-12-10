import Link from "next/link";
import type { ReactNode } from "react";

type Props = { titulo: string; frase?: string; trilha?: { nome: string; href: string }[]; children?: ReactNode };

/** Abertura escura das páginas, com a borda de baixo em curva. */
export function Topo({ titulo, frase, trilha = [], children }: Props) {
  return (
    <section className="relative overflow-hidden bg-tinta text-cal">
      <p
        aria-hidden="true"
        className="titulo contorno absolute top-1/2 left-1/2 -translate-1/2 text-[clamp(6rem,16vw,14rem)] whitespace-nowrap select-none"
      >
        {titulo}
      </p>
      <div className="largura relative flex flex-col items-center gap-5 pt-10 pb-16 text-center">
        <nav aria-label="Você está em" className="etiqueta flex flex-wrap justify-center gap-x-4 gap-y-2 tracking-[0.12em] text-prata">
          <Link href="/" className="hover:text-limao">
            Página inicial
          </Link>
          {trilha.map(({ nome, href }) => (
            <span key={href} className="flex gap-x-4">
              <span aria-hidden="true">/</span>
              <Link href={href} className="hover:text-limao">
                {nome}
              </Link>
            </span>
          ))}
          <span className="flex gap-x-4">
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-limao">
              {titulo}
            </span>
          </span>
        </nav>
        <h1 className="titulo max-w-5xl text-[clamp(2.25rem,5.5vw,4.5rem)] text-balance">{titulo}</h1>
        <span aria-hidden="true" className="h-1.25 w-21 bg-limao" />
        {frase && <p className="max-w-156 leading-relaxed text-prata">{frase}</p>}
        {children}
      </div>
      <div aria-hidden="true" className="curva-rasa relative -mb-px h-5 bg-cal" />
    </section>
  );
}
