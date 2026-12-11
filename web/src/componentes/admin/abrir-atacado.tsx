"use client";

import type { MouseEvent } from "react";

const ENDERECO = "https://atacado.n1glovesbrasil.com.br/";

/** A N1 não deixa o site dela abrir dentro de outro, por isso ele abre numa janela por cima do painel. */
export function AbrirAtacado() {
  function abrir(evento: MouseEvent<HTMLAnchorElement>) {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();

    const largura = Math.min(1280, Math.round(window.outerWidth * 0.9));
    const altura = Math.round(window.outerHeight * 0.85);
    const esquerda = Math.round(window.screenX + (window.outerWidth - largura) / 2);
    const topo = Math.round(window.screenY + (window.outerHeight - altura) / 2);
    // "noopener" impede o site de fora de mexer na página do painel.
    window.open(
      ENDERECO,
      "_blank",
      `popup,noopener,noreferrer,width=${largura},height=${altura},left=${esquerda},top=${topo}`,
    );
  }

  return (
    <a href={ENDERECO} target="_blank" rel="noopener noreferrer" onClick={abrir} className="botao self-start">
      Abrir o atacado da N1
    </a>
  );
}
