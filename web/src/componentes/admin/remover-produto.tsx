"use client";

import { useRef, useState, useTransition } from "react";
import { removerProduto } from "@/app/admin/acoes";
import type { Tipo } from "@/lib/tipos";

export function RemoverProduto({ id, nome, tipo }: { id: number; nome: string; tipo: Tipo }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [removendo, iniciar] = useTransition();

  function confirmar() {
    iniciar(async () => {
      const falha = await removerProduto(id, tipo);
      setErro(falha?.mensagem ?? null);
      if (!falha) dialogo.current?.close();
    });
  }

  return (
    <>
      <button type="button" className="link min-h-11 text-erro" onClick={() => dialogo.current?.showModal()}>
        Remover<span className="sr-only"> {nome}</span>
      </button>
      <dialog ref={dialogo} aria-labelledby={`remover-${id}`} className="m-auto w-full max-w-md p-7 text-tinta backdrop:bg-tinta/60">
        <div className="flex flex-col gap-5">
          <h2 id={`remover-${id}`} className="text-xl font-bold">
            Remover {nome}?
          </h2>
          <p>
            O produto e as fotos são apagados de vez. Os pedidos já feitos continuam guardados. Para só tirar da vitrine, edite
            e desmarque “Mostrar na loja”.
          </p>
          {erro && (
            <p role="alert" className="font-semibold text-erro">
              {erro}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" className="botao-linha" onClick={() => dialogo.current?.close()}>
              Cancelar
            </button>
            <button type="button" className="botao bg-erro! text-cal! hover:bg-erro/85!" disabled={removendo} onClick={confirmar}>
              {removendo ? "Removendo…" : "Remover produto"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
