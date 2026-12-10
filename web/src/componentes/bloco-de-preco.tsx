import { dinheiro } from "@/lib/formato";
import { CONDICOES } from "@/lib/loja";
import { condicoes, selo, TEM_PIX } from "@/lib/preco";

type Props = { preco: number; promocional: number | null };

/** Preço completo, da página da luva e da compra rápida. */
export function BlocoDePreco({ preco, promocional }: Props) {
  const { venda, de, pix, economiaNoPix, desconto, parcela } = condicoes(preco, promocional);
  const etiqueta = selo(desconto);

  return (
    <div className="flex flex-col items-start gap-2 tabular-nums">
      {(etiqueta || de !== null) && (
        <p className="flex items-center gap-2.5">
          {etiqueta && <span className="titulo bg-tinta px-2 py-1 text-sm text-limao">{etiqueta}</span>}
          {de !== null && (
            <span className="text-sm text-cinza">
              de <s>{dinheiro(de)}</s>
            </span>
          )}
        </p>
      )}
      <p className="titulo text-[2.75rem]">{dinheiro(venda)}</p>
      {parcela && (
        <p className="text-cinza">
          em até{" "}
          <strong className="text-tinta">
            {CONDICOES.parcelas}x de {dinheiro(parcela)}
          </strong>{" "}
          sem juros no cartão
        </p>
      )}
      {TEM_PIX && (
        <>
          <p>
            ou <strong>{dinheiro(pix)}</strong>{" "}
            <span className="ml-1 bg-limao px-1.5 py-0.5 text-[0.8125rem] font-bold">no Pix ({CONDICOES.descontoPix}% off)</span>
          </p>
          <p className="marcador flex items-center gap-2 text-[0.8125rem] font-bold text-verde">
            Economia de {dinheiro(economiaNoPix)} pagando no Pix
          </p>
        </>
      )}
    </div>
  );
}
