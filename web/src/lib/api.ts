import "server-only";
import { connection } from "next/server";
import type { Falha } from "./tipos";

const API_URL = (process.env.API_URL ?? "http://localhost:8080").replace(/\/$/, "");

export class ErroDaApi extends Error {
  constructor(
    readonly status: number,
    readonly falha: Falha,
  ) {
    super(falha.mensagem);
  }
}

type Opcoes = { metodo?: string; corpo?: unknown; token?: string; guardar?: boolean };

/** Etiqueta das respostas guardadas. Quem muda o catálogo avisa com `updateTag(CATALOGO)`. */
export const CATALOGO = "catalogo";

/**
 * Chamada à API Java. Com `guardar`, a resposta vale por uma hora: a loja abre rápido mesmo com a API dormindo.
 * Use só no que é igual para todo mundo.
 */
export async function api<T>(caminho: string, { metodo = "GET", corpo, token, guardar }: Opcoes = {}): Promise<T> {
  // A API só existe com o site no ar: nada de buscar na hora de montar o site.
  if (guardar) await connection();
  const arquivo = corpo instanceof FormData;
  const resposta = await fetch(API_URL + caminho, {
    method: metodo,
    ...(guardar ? { next: { revalidate: 3600, tags: [CATALOGO] } } : { cache: "no-store" }),
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(corpo !== undefined && !arquivo && { "Content-Type": "application/json" }),
    },
    body: corpo === undefined ? undefined : arquivo ? corpo : JSON.stringify(corpo),
  });

  if (!resposta.ok) {
    const problema = await resposta.json().catch(() => null);
    throw new ErroDaApi(resposta.status, {
      mensagem: problema?.detail ?? "Algo deu errado. Tente de novo.",
      erros: problema?.erros ?? {},
    });
  }
  return resposta.status === 204 ? (undefined as T) : resposta.json();
}

/** Igual a `api`, mas devolve null quando o item não existe. */
export async function apiOuNada<T>(caminho: string, opcoes?: Opcoes): Promise<T | null> {
  try {
    return await api<T>(caminho, opcoes);
  } catch (e) {
    if (e instanceof ErroDaApi && (e.status === 404 || e.status === 400)) return null;
    throw e;
  }
}

/** Converte um erro em algo que o formulário consegue mostrar. */
export function comoFalha(e: unknown): Falha {
  if (e instanceof ErroDaApi) return e.falha;
  console.error(e);
  return { mensagem: "Não conseguimos falar com o servidor. Tente de novo em instantes.", erros: {} };
}
