import "server-only";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, CATALOGO, ErroDaApi } from "./api";

export const COOKIE_SESSAO = "sessao";

/** Chamada à API como administrador. Sem login, ou com login vencido, leva para a tela de entrada. */
export async function apiAdmin<T>(caminho: string, opcoes: { metodo?: string; corpo?: unknown } = {}): Promise<T> {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) redirect("/admin/entrar");
  try {
    const resposta = await api<T>(caminho, { ...opcoes, token });
    // O que muda no painel aparece na loja na hora.
    if (opcoes.metodo) updateTag(CATALOGO);
    return resposta;
  } catch (e) {
    if (e instanceof ErroDaApi && e.status === 401) redirect("/admin/entrar");
    throw e;
  }
}
