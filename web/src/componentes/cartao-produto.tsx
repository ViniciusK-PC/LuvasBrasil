import Link from "next/link";
import { dinheiro } from "@/lib/formato";
import { CONDICOES } from "@/lib/loja";
import { condicoes, selo, TEM_PIX } from "@/lib/preco";
import { tipoDoProduto } from "@/lib/rotulos";
import type { ProdutoResumo } from "@/lib/tipos";
import { AcoesDoCartao } from "./acoes-do-cartao";
import { Foto } from "./foto";

const POUCAS_UNIDADES = 5;

export function CartaoProduto({ produto: p, sizes }: { produto: ProdutoResumo; sizes: string }) {
  const estoque = p.tamanhos.reduce((soma, t) => soma + t.estoque, 0);
  const { venda, de, pix, desconto, parcela } = condicoes(p.precoCentavos, p.precoPromocionalCentavos);
  const etiqueta = estoque === 0 ? "Esgotado" : selo(desconto);

  return (
    <article className="flex h-full flex-col items-center text-center">
      <Link href={`/produtos/${p.slug}`} className="group flex w-full flex-1 flex-col items-center">
        <span className="relative block aspect-5/6 w-full overflow-hidden bg-cal">
          <span className={`absolute inset-0 transition-transform duration-300 group-hover:scale-105 ${estoque === 0 ? "opacity-45 grayscale" : ""}`}>
            <Foto src={p.imagem} nome="" categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} sizes={sizes} />
          </span>
          {etiqueta && (
            <span className="absolute top-2 left-2 bg-tinta px-2 py-1.5 text-[0.6875rem] leading-none font-bold tracking-wide text-limao uppercase">
              {etiqueta}
            </span>
          )}
        </span>
        <span className="pt-2 text-sm leading-tight text-cinza">{tipoDoProduto(p)}</span>
        <span role="heading" aria-level={3} className="titulo flex-1 pt-0.5 pb-1.5 text-[0.9375rem] leading-tight! tracking-wide group-hover:underline">
          {p.nome}
        </span>
      </Link>

      <p className="flex w-full flex-wrap items-baseline justify-center gap-x-2.5 bg-limao px-2 py-1 tabular-nums max-sm:flex-col-reverse max-sm:items-center">
        <span className="font-bold">
          <span className="text-xs">R$</span> <span className="text-xl">{semCifrao(pix)}</span>
        </span>
        {de !== null && (
          <s className="text-xs text-oliva">
            <span className="sr-only">De </span>
            {dinheiro(de)}
          </s>
        )}
      </p>
      {TEM_PIX && <p className="pt-1.5 text-[0.8125rem] text-cinza">no Pix com {CONDICOES.descontoPix}% off</p>}
      {(TEM_PIX || parcela) && (
        <p className="pt-0.5 text-xs text-cinza tabular-nums">
          {TEM_PIX && `ou ${dinheiro(venda)}`}
          {parcela && ` em ${CONDICOES.parcelas}x de ${dinheiro(parcela)}`}
        </p>
      )}

      <AcoesDoCartao
        produto={p}
        situacao={estoque === 0 ? "Esgotado" : estoque <= POUCAS_UNIDADES ? "Últimas unidades" : "Em estoque"}
      />
    </article>
  );
}

/** "265,05", sem o "R$" na frente. */
function semCifrao(centavos: number) {
  return dinheiro(centavos).replace(/^R\$\s*/, "");
}
