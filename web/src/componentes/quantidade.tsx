"use client";

type Props = { valor: number; maximo: number; aoMudar: (valor: number) => void };

const BOTAO = "grid size-10 place-items-center text-lg font-bold hover:bg-neblina disabled:text-risco disabled:hover:bg-transparent";

export function Quantidade({ valor, maximo, aoMudar }: Props) {
  return (
    <div role="group" aria-label="Quantidade" className="flex w-max items-center border border-tinta">
      <button type="button" aria-label="Diminuir" className={BOTAO} disabled={valor <= 1} onClick={() => aoMudar(valor - 1)}>
        −
      </button>
      <span aria-live="polite" className="w-8 text-center font-bold tabular-nums">
        {valor}
      </span>
      <button type="button" aria-label="Aumentar" className={BOTAO} disabled={valor >= maximo} onClick={() => aoMudar(valor + 1)}>
        +
      </button>
    </div>
  );
}
