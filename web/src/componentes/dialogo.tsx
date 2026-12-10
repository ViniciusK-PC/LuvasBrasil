"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = { aberto: boolean; aoFechar: () => void; rotulo: string; className: string; children: ReactNode };

/** Janela por cima da página. Fecha com Esc e com clique fora. */
export function Dialogo({ aberto, aoFechar, rotulo, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      aria-label={rotulo}
      onClose={aoFechar}
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
      className={className}
    >
      {aberto && children}
    </dialog>
  );
}
