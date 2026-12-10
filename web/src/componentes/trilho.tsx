"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icone } from "./icone";

/** Lista que desliza para os lados, com setas quando não cabe tudo. */
export function Trilho({ children, rotulo }: { children: ReactNode; rotulo: string }) {
  const lista = useRef<HTMLUListElement>(null);
  const [pode, setPode] = useState({ voltar: false, avancar: false });

  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const medir = () =>
      setPode({ voltar: ul.scrollLeft > 4, avancar: ul.scrollLeft + ul.clientWidth < ul.scrollWidth - 4 });
    medir();
    ul.addEventListener("scroll", medir, { passive: true });
    const tamanho = new ResizeObserver(medir);
    tamanho.observe(ul);
    return () => {
      ul.removeEventListener("scroll", medir);
      tamanho.disconnect();
    };
  }, []);

  function andar(lado: 1 | -1) {
    const ul = lista.current;
    ul?.scrollBy({ left: lado * ul.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <ul
        ref={lista}
        aria-label={rotulo}
        className="sem-barra relative grid snap-x snap-mandatory auto-cols-[calc((100%-1rem)/2)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain sm:auto-cols-[calc((100%-2.75rem)/3)] sm:gap-5.5 lg:auto-cols-[calc((100%-4.125rem)/4)] xl:auto-cols-[calc((100%-5.5rem)/5)] [&>li]:snap-start"
      >
        {children}
      </ul>
      {pode.voltar && <Seta lado="esquerda" aoClicar={() => andar(-1)} />}
      {pode.avancar && <Seta lado="direita" aoClicar={() => andar(1)} />}
    </div>
  );
}

function Seta({ lado, aoClicar }: { lado: "esquerda" | "direita"; aoClicar: () => void }) {
  return (
    <button
      type="button"
      aria-label={lado === "direita" ? "Ver mais produtos" : "Voltar"}
      onClick={aoClicar}
      className={`absolute top-28 grid size-9 place-items-center bg-tinta text-limao hover:bg-limao hover:text-tinta sm:size-11 ${lado === "direita" ? "-right-2 sm:-right-5 xl:-right-16" : "-left-2 sm:-left-5 xl:-left-16"}`}
    >
      <Icone nome={lado} className="size-5" />
    </button>
  );
}
