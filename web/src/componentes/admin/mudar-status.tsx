"use client";

import { useState, useTransition } from "react";
import { mudarStatus } from "@/app/admin/acoes";
import { STATUS } from "@/lib/rotulos";
import type { StatusPedido } from "@/lib/tipos";

export function MudarStatus({ numero, status }: { numero: number; status: StatusPedido }) {
  const [escolhido, setEscolhido] = useState(status);
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, iniciar] = useTransition();
  const cancelado = status === "CANCELADO";

  function salvar() {
    iniciar(async () => {
      const falha = await mudarStatus(numero, escolhido);
      setErro(falha?.mensagem ?? null);
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="situacao" className="font-bold">
        Situação
      </label>
      <select id="situacao" className="campo" value={escolhido} disabled={cancelado} onChange={(e) => setEscolhido(e.target.value as StatusPedido)}>
        {Object.entries(STATUS).map(([valor, nome]) => (
          <option key={valor} value={valor}>
            {nome}
          </option>
        ))}
      </select>
      {cancelado && <p className="text-sm text-cinza">Pedido cancelado. O estoque já voltou.</p>}
      {escolhido !== status && (
        <>
          {escolhido === "CANCELADO" && <p className="text-sm font-semibold">O estoque volta para a loja e o pedido não pode ser reaberto.</p>}
          <button type="button" className="botao" disabled={salvando} onClick={salvar}>
            {salvando ? "Salvando…" : "Salvar situação"}
          </button>
        </>
      )}
      {erro && (
        <p role="alert" className="font-semibold text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
