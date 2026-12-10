"use client";

import { useActionState } from "react";
import { entrar } from "@/app/admin/acoes";
import { Campo } from "../campo";

export function FormularioEntrar() {
  const [falha, acao, enviando] = useActionState(entrar, null);
  return (
    <form action={acao} className="flex flex-col gap-4">
      <Campo rotulo="E-mail" nome="email" type="text" autoCapitalize="none" autoComplete="username" required />
      <Campo rotulo="Senha" nome="senha" type="password" autoComplete="current-password" required />
      {falha && (
        <p role="alert" className="font-semibold text-erro">
          {falha.mensagem}
        </p>
      )}
      <button className="botao" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
