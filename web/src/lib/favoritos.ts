"use client";

import { useSyncExternalStore } from "react";

const CHAVE = "favoritos";
const VAZIO: string[] = [];
const ouvintes = new Set<() => void>();
let cache: { texto: string | null; slugs: string[] } = { texto: null, slugs: VAZIO };

function ler(): string[] {
  const texto = localStorage.getItem(CHAVE);
  if (texto === cache.texto) return cache.slugs;
  let slugs = VAZIO;
  try {
    const lido: unknown = JSON.parse(texto ?? "[]");
    if (Array.isArray(lido)) slugs = lido.filter((s): s is string => typeof s === "string");
  } catch {
    // Conteúdo estragado no navegador: começa sem favoritos.
  }
  cache = { texto, slugs };
  return slugs;
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  window.addEventListener("storage", avisar);
  return () => {
    ouvintes.delete(avisar);
    window.removeEventListener("storage", avisar);
  };
}

/** null enquanto a página ainda está sendo montada no servidor. */
export function useFavoritos(): string[] | null {
  return useSyncExternalStore<string[] | null>(assinar, ler, () => null);
}

export function alternarFavorito(slug: string) {
  const atual = ler();
  const novos = atual.includes(slug) ? atual.filter((s) => s !== slug) : [...atual, slug];
  localStorage.setItem(CHAVE, JSON.stringify(novos));
  ouvintes.forEach((avisar) => avisar());
}
