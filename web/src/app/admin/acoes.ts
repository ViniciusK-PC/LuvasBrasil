"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect, unstable_rethrow as relancar } from "next/navigation";
import { api, comoFalha } from "@/lib/api";
import { apiAdmin, COOKIE_SESSAO } from "@/lib/sessao";
import type { Falha, ProdutoAdmin, StatusPedido, Tipo } from "@/lib/tipos";

/** Roda a ação e devolve a falha para a tela. Os redirecionamentos do Next passam direto. */
async function tentar(acao: () => Promise<void>): Promise<Falha | null> {
  try {
    await acao();
    return null;
  } catch (e) {
    relancar(e);
    return comoFalha(e);
  }
}

export async function entrar(_: Falha | null, formulario: FormData): Promise<Falha | null> {
  return tentar(async () => {
    const { token, expiraEm } = await api<{ token: string; expiraEm: string }>("/api/auth/login", {
      metodo: "POST",
      corpo: { email: String(formulario.get("email") ?? ""), senha: String(formulario.get("senha") ?? "") },
    });
    (await cookies()).set(COOKIE_SESSAO, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/admin",
      expires: new Date(expiraEm),
    });
    redirect("/admin");
  });
}

export async function sair() {
  (await cookies()).delete({ name: COOKIE_SESSAO, path: "/admin" });
  redirect("/admin/entrar");
}

export type DadosProduto = Omit<ProdutoAdmin, "id" | "slug" | "categoria" | "imagens" | "tamanhos"> & {
  variacoes: { tamanho: string; estoque: number }[];
};

export async function criarProduto(dados: DadosProduto, fotos: FormData): Promise<Falha | null> {
  return tentar(async () => {
    const { id } = await apiAdmin<ProdutoAdmin>("/api/admin/produtos", { metodo: "POST", corpo: dados });
    if (fotos.has("arquivos")) {
      try {
        await apiAdmin(`/api/admin/produtos/${id}/imagens`, { metodo: "POST", corpo: fotos });
      } catch (e) {
        relancar(e);
        // O produto já existe; leva para a edição, onde dá para enviar as fotos de novo.
        redirect(`/admin/produtos/${id}?aviso=fotos`);
      }
    }
    redirect(`/admin?tipo=${dados.tipo}&aviso=criado`);
  });
}

export async function editarProduto(id: number, dados: DadosProduto): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/produtos/${id}`, { metodo: "PUT", corpo: dados });
    redirect(`/admin?tipo=${dados.tipo}&aviso=salvo`);
  });
}

export async function removerProduto(id: number, tipo: Tipo): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/produtos/${id}`, { metodo: "DELETE" });
    redirect(`/admin?tipo=${tipo}&aviso=removido`);
  });
}

export async function enviarFotos(id: number, fotos: FormData): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/produtos/${id}/imagens`, { metodo: "POST", corpo: fotos });
    refresh();
  });
}

export async function removerFoto(id: number, imagemId: number): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/produtos/${id}/imagens/${imagemId}`, { metodo: "DELETE" });
    refresh();
  });
}

export async function definirCapa(id: number, imagemId: number): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/produtos/${id}/imagens/${imagemId}/capa`, { metodo: "PUT" });
    refresh();
  });
}

export async function mudarStatus(numero: number, status: StatusPedido): Promise<Falha | null> {
  return tentar(async () => {
    await apiAdmin(`/api/admin/pedidos/${numero}/status`, { metodo: "PUT", corpo: { status } });
    refresh();
  });
}
