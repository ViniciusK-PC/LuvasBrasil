"use client";

import { useState } from "react";
import { MEDIDAS_ADULTO, MEDIDAS_INFANTIL } from "@/lib/medidas";
import { Dialogo } from "./dialogo";
import { Icone } from "./icone";

/** Botão que abre a tabela de medidas. */
export function TabelaDeMedidas({ className }: { className: string }) {
  const [aberta, setAberta] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAberta(true)} className={className}>
        <Icone nome="regua" className="size-5" />
        Tabela de medidas
      </button>
      <Dialogo
        aberto={aberta}
        aoFechar={() => setAberta(false)}
        rotulo="Tabela de medidas"
        className="m-auto max-h-[calc(100dvh-2rem)]! w-[min(94vw,42rem)] overflow-y-auto bg-cal text-tinta"
      >
        <div className="flex items-center justify-between bg-tinta py-2 pr-2 pl-6 text-cal">
          <h2 className="titulo text-xl">Tabela de medidas</h2>
          <button type="button" aria-label="Fechar" onClick={() => setAberta(false)} className="grid size-11 place-items-center hover:text-limao">
            <Icone nome="fechar" className="size-5" />
          </button>
        </div>
        <div className="flex flex-col gap-6 p-6">
          <p>
            Passe uma fita métrica em volta da palma da mão, na parte mais larga e sem o polegar. Se ficar entre dois tamanhos,
            escolha o maior.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <Tabela titulo="Adulto" coluna="Volta da palma" linhas={MEDIDAS_ADULTO} />
            <Tabela titulo="Infantil" coluna="Idade" linhas={MEDIDAS_INFANTIL} />
          </div>
          <p className="text-sm text-cinza">Referência geral. A forma pode mudar um pouco de uma marca para outra.</p>
        </div>
      </Dialogo>
    </>
  );
}

function Tabela({ titulo, coluna, linhas }: { titulo: string; coluna: string; linhas: string[][] }) {
  return (
    <table className="w-full self-start text-left">
      <caption className="titulo marcador pb-3 text-left text-lg [&::before]:mr-2.5">{titulo}</caption>
      <thead>
        <tr className="bg-neblina text-sm">
          <th scope="col" className="px-3 py-2">
            Tamanho
          </th>
          <th scope="col" className="px-3 py-2">
            {coluna}
          </th>
        </tr>
      </thead>
      <tbody>
        {linhas.map(([tamanho, medida]) => (
          <tr key={tamanho} className="border-b border-risco">
            <th scope="row" className="px-3 py-2 tabular-nums">
              {tamanho}
            </th>
            <td className="px-3 py-2 tabular-nums">{medida}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
