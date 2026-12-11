"use client";

import type { MouseEvent } from "react";

const ENDERECO = "https://atacado.n1glovesbrasil.com.br/";

// Guardada para o segundo clique trazer a mesma janela de volta, sem perder o que estava aberto nela.
let janela: Window | null = null;

/** A N1 não deixa o site dela abrir dentro de outro, por isso ele abre numa janela por cima do painel. */
export function AbrirAtacado() {
  function abrir(evento: MouseEvent<HTMLAnchorElement>) {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;

    if (janela && !janela.closed) {
      evento.preventDefault();
      janela.focus();
      return;
    }

    const largura = Math.min(1280, Math.round(window.outerWidth * 0.9));
    const altura = Math.round(window.outerHeight * 0.85);
    const esquerda = Math.round(window.screenX + (window.outerWidth - largura) / 2);
    const topo = Math.round(window.screenY + (window.outerHeight - altura) / 2);

    janela = window.open(ENDERECO, "_blank", `popup,width=${largura},height=${altura},left=${esquerda},top=${topo}`);
    // Janela bloqueada pelo navegador: o link segue e abre numa aba comum.
    if (!janela) return;

    evento.preventDefault();
    // Sem isto, o site de fora poderia mudar a página do painel.
    janela.opener = null;
  }

  return (
    <a href={ENDERECO} target="_blank" rel="noopener noreferrer" onClick={abrir} className="botao self-start">
      Abrir o atacado da N1
    </a>
  );
}
