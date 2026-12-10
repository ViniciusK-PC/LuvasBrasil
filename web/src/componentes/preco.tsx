import { dinheiro } from "@/lib/formato";

/** Preço simples, usado no painel. */
export function Preco({ preco, promocional }: { preco: number; promocional: number | null }) {
  if (promocional === null) {
    return <p className="text-lg font-bold tabular-nums">{dinheiro(preco)}</p>;
  }
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5 tabular-nums">
      <span className="text-lg font-bold">
        <span className="sr-only">Por </span>
        {dinheiro(promocional)}
      </span>
      <s className="text-sm text-cinza">
        <span className="sr-only">De </span>
        {dinheiro(preco)}
      </s>
    </p>
  );
}
