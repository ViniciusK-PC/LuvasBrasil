import type { Tamanho } from "./tipos";

/** Bola, mala e outros que só têm um tamanho já vêm escolhidos. */
export function tamanhoUnico(tamanhos: Tamanho[]) {
  return tamanhos.length === 1 && tamanhos[0].estoque > 0 ? tamanhos[0].id : null;
}
