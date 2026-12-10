"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BANNERS, type Banner } from "@/lib/vitrine";
import { Icone } from "./icone";
import { Marca } from "./marca";

/** Banners grandes do topo da página inicial. */
export function Banners() {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const [tocando, setTocando] = useState(true);
  const [emFoco, setEmFoco] = useState(false);

  function ir(indice: number) {
    const ul = trilho.current;
    if (!ul) return;
    const alvo = (indice + BANNERS.length) % BANNERS.length;
    ul.scrollTo({ left: alvo * ul.clientWidth, behavior: "smooth" });
  }

  useEffect(() => {
    if (!tocando || emFoco || BANNERS.length < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const troca = setInterval(() => {
      const ul = trilho.current;
      if (!ul) return;
      const proximo = (Math.round(ul.scrollLeft / ul.clientWidth) + 1) % BANNERS.length;
      ul.scrollTo({ left: proximo * ul.clientWidth, behavior: "smooth" });
    }, 6500);
    return () => clearInterval(troca);
  }, [tocando, emFoco]);

  return (
    <section
      aria-label="Destaques"
      aria-roledescription="carrossel"
      className="relative bg-tinta text-cal"
      onMouseEnter={() => setEmFoco(true)}
      onMouseLeave={() => setEmFoco(false)}
      onFocus={() => setEmFoco(true)}
      onBlur={() => setEmFoco(false)}
    >
      <ul
        ref={trilho}
        onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="sem-barra flex snap-x snap-mandatory overflow-x-auto"
      >
        {BANNERS.map((b, i) => (
          <li key={b.href} inert={i !== atual} className="w-full shrink-0 snap-start">
            <Quadro banner={b} primeiro={i === 0} />
          </li>
        ))}
      </ul>

      {BANNERS.length > 1 && (
        <div className="absolute bottom-4 left-[clamp(1rem,6vw,5rem)] flex h-9 items-center bg-tinta/55">
          <Botao rotulo="Banner anterior" icone="esquerda" aoClicar={() => ir(atual - 1)} />
          <span className="flex gap-1.5">
            {BANNERS.map((b, i) => (
              <button
                key={b.href}
                type="button"
                aria-label={`Banner ${i + 1} de ${BANNERS.length}`}
                aria-current={i === atual ? "true" : undefined}
                onClick={() => ir(i)}
                className="group grid h-9 place-items-center"
              >
                <span className="h-1 w-5.5 bg-cal/55 transition-all group-hover:bg-cal group-aria-[current]:w-9.5 group-aria-[current]:bg-limao" />
              </button>
            ))}
          </span>
          <Botao rotulo="Próximo banner" icone="direita" aoClicar={() => ir(atual + 1)} />
          <Botao rotulo={tocando ? "Pausar banners" : "Retomar banners"} icone={tocando ? "pausa" : "tocar"} aoClicar={() => setTocando(!tocando)} />
        </div>
      )}
    </section>
  );
}

function Botao({ rotulo, icone, aoClicar }: { rotulo: string; icone: "esquerda" | "direita" | "pausa" | "tocar"; aoClicar: () => void }) {
  return (
    <button type="button" aria-label={rotulo} onClick={aoClicar} className="grid size-9 place-items-center hover:text-limao">
      <Icone nome={icone} className="size-4" />
    </button>
  );
}

function Quadro({ banner: b, primeiro }: { banner: Banner; primeiro: boolean }) {
  return (
    <div className="relative h-104 overflow-hidden sm:h-auto sm:aspect-3/1 sm:min-h-100" style={{ background: b.fundo }}>
      {b.foto ? (
        <>
          <Image src={b.foto} alt="" fill sizes="100vw" preload={primeiro} className={`object-cover ${b.fotoCelular ? "max-sm:hidden" : ""}`} />
          {b.fotoCelular && <Image src={b.fotoCelular} alt="" fill sizes="100vw" preload={primeiro} className="object-cover sm:hidden" />}
        </>
      ) : (
        <>
          <Recorte src={b.luvas[1]} prioridade={primeiro} className="top-[2%] left-[70%] h-[86%] rotate-[14deg] max-sm:hidden" />
          <Recorte
            src={b.luvas[0]}
            prioridade={primeiro}
            className="top-[-2%] left-[44%] h-[112%] -rotate-[6deg] max-sm:top-[44%] max-sm:left-[26%] max-sm:h-[68%]"
          />
        </>
      )}

      <div className="relative flex h-full max-w-[60%] flex-col items-start justify-center gap-4 pb-10 pl-[clamp(1rem,4vw,3.5rem)] max-sm:max-w-full max-sm:justify-start max-sm:gap-3 max-sm:pt-7">
        <span className="max-sm:hidden">
          <Marca />
        </span>
        <p className="titulo text-[clamp(1.125rem,2.6vw,2.5rem)]" style={{ color: b.cor }}>
          {b.etiqueta}
        </p>
        <p className="titulo text-[clamp(2.25rem,4.6vw,5rem)] text-[#fff6e8]">
          <span className="block">{b.titulo[0]}</span>
          <span className="block" style={{ color: b.cor }}>
            {b.titulo[1]}
          </span>
        </p>
        <Link
          href={b.href}
          className="titulo mt-2 flex min-h-12 -skew-x-12 items-center text-lg text-tinta transition-[padding] sm:min-h-13.5 sm:text-2xl"
          style={{ background: b.cor }}
        >
          <span className="flex skew-x-12 items-center gap-8 px-5">
            {b.botao}
            <Icone nome="direita" className="size-5" />
          </span>
        </Link>
      </div>
    </div>
  );
}

function Recorte({ src, prioridade, className }: { src: string; prioridade: boolean; className: string }) {
  return (
    <span className={`absolute aspect-square drop-shadow-[0_24px_40px_rgb(0_0_0/0.55)] ${className}`}>
      <Image src={src} alt="" fill sizes="(min-width: 640px) 40vw, 75vw" preload={prioridade} className="object-contain" />
    </span>
  );
}
