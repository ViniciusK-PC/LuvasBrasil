"use client";

import { useSyncExternalStore } from "react";

/** O navegador guarda só o quê e quanto. Nome, preço e estoque vêm sempre da API. */
export type ItemGuardado = { variacaoId: number; quantidade: number };

const CHAVE = "carrinho";
const VAZIO: ItemGuardado[] = [];
const ouvintes = new Set<() => void>();
let cache: { texto: string | null; itens: ItemGuardado[] } = { texto: null, itens: VAZIO };

function ler(): ItemGuardado[] {
  const texto = localStorage.getItem(CHAVE);
  if (texto === cache.texto) return cache.itens;
  let itens = VAZIO;
  try {
    const lido: unknown = JSON.parse(texto ?? "[]");
    if (Array.isArray(lido)) {
      itens = lido.filter(
        (i): i is ItemGuardado => Number.isInteger(i?.variacaoId) && Number.isInteger(i?.quantidade) && i.quantidade > 0,
      );
    }
  } catch {
    // Conteúdo estragado no navegador: começa com o carrinho vazio.
  }
  cache = { texto, itens };
  return itens;
}

function gravar(itens: ItemGuardado[]) {
  localStorage.setItem(CHAVE, JSON.stringify(itens));
  ouvintes.forEach((avisar) => avisar());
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
export function useCarrinho(): ItemGuardado[] | null {
  return useSyncExternalStore<ItemGuardado[] | null>(assinar, ler, () => null);
}

export function adicionar(variacaoId: number, quantidade: number, estoque: number) {
  const atual = ler();
  const existente = atual.find((i) => i.variacaoId === variacaoId);
  const nova = Math.min((existente?.quantidade ?? 0) + quantidade, estoque);
  gravar([...atual.filter((i) => i.variacaoId !== variacaoId), { variacaoId, quantidade: nova }]);
}

export function mudarQuantidade(variacaoId: number, quantidade: number) {
  gravar(ler().map((i) => (i.variacaoId === variacaoId ? { ...i, quantidade } : i)));
}

export function remover(variacaoId: number) {
  gravar(ler().filter((i) => i.variacaoId !== variacaoId));
}

export function esvaziar() {
  gravar([]);
}

const ABRIR = "abrir-carrinho";

/** Abre a gaveta do carrinho, que fica no cabeçalho. */
export function abrirCarrinho() {
  window.dispatchEvent(new Event(ABRIR));
}

export function aoAbrirCarrinho(abrir: () => void) {
  window.addEventListener(ABRIR, abrir);
  return () => window.removeEventListener(ABRIR, abrir);
}
