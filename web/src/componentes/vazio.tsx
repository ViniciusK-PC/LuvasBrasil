import Link from "next/link";
import type { ReactNode } from "react";
import { LOJA } from "@/lib/loja";

type Props = { inicio: string; destaque: string; frase: string; acao?: ReactNode; pagina?: boolean };

/** Aviso de tela cheia: carrinho vazio, página que não existe, erro. `pagina` quando ele é o título da página. */
export function Vazio({ inicio, destaque, frase, acao, pagina }: Props) {
  const Titulo = pagina ? "h1" : "p";
  return (
    <div className="largura flex flex-col items-center gap-5 py-24 text-center sm:py-32">
      <p className="etiqueta flex items-center gap-3 text-sm tracking-[0.2em] text-cinza before:h-0.5 before:w-7 before:bg-limao">
        {LOJA.apelido}
      </p>
      <Titulo className="largo max-w-2xl text-[clamp(2rem,5.5vw,3rem)] leading-[1.1] text-balance">
        {inicio} <span className="inline-block bg-tinta px-2 text-limao">{destaque}</span>
      </Titulo>
      <p className="max-w-lg text-cinza">{frase}</p>
      <div className="pt-2">
        {acao ?? (
          <Link href="/produtos" className="botao min-h-14 px-8">
            Ver todos os produtos
          </Link>
        )}
      </div>
    </div>
  );
}
