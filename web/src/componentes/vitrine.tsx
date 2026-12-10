import Link from "next/link";
import type { ProdutoResumo } from "@/lib/tipos";
import { CartaoProduto } from "./cartao-produto";
import { Icone } from "./icone";
import { Trilho } from "./trilho";

type Props = { titulo: string; produtos: ProdutoResumo[]; total: number; href: string };

const SIZES = "(min-width: 1280px) 210px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";

/** Título, total de produtos e os cartões lado a lado. */
export function Vitrine({ titulo, produtos, total, href }: Props) {
  if (produtos.length === 0) return null;
  return (
    <section aria-label={titulo} className="largura-vitrine flex flex-col gap-7 pt-8 pb-12">
      <div className="flex items-center justify-between gap-4">
        <h2 className="titulo flex items-center gap-3 text-2xl before:h-4 before:w-1.75 before:shrink-0 before:bg-limao sm:text-[1.75rem]">
          <Link href={href} className="border-b-3 border-tinta pb-1 hover:border-limao">
            {titulo}
          </Link>
        </h2>
        <div className="flex shrink-0 items-center gap-3.5">
          <span className="etiqueta bg-tinta px-2.5 py-1.5 text-cal">{total === 1 ? "1 produto" : `${total} produtos`}</span>
          <Link href={href} className="titulo hidden items-center gap-1.5 text-[0.9375rem] tracking-wide hover:underline sm:flex">
            Ver tudo
            <Icone nome="direita" className="size-4.5" />
          </Link>
        </div>
      </div>
      <Trilho rotulo={titulo}>
        {produtos.map((p) => (
          <li key={p.slug}>
            <CartaoProduto produto={p} sizes={SIZES} />
          </li>
        ))}
      </Trilho>
    </section>
  );
}
