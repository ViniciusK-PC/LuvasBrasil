"use client";

import Form from "next/form";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { abrirCarrinho, useCarrinho } from "@/lib/carrinho";
import { useFavoritos } from "@/lib/favoritos";
import { LOJA } from "@/lib/loja";
import { CATEGORIAS_DO_MENU, enderecoDoModelo, MENU } from "@/lib/navegacao";
import type { Modelo } from "@/lib/tipos";
import { Dialogo } from "./dialogo";
import { GavetaCarrinho } from "./gaveta-carrinho";
import { Icone } from "./icone";
import { Marca } from "./marca";

export function Cabecalho({ modelos }: { modelos: Modelo[] }) {
  const [menu, setMenu] = useState(false);
  const [busca, setBusca] = useState(false);

  useEffect(() => {
    if (!busca) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setBusca(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [busca]);

  return (
    <header className="sticky top-0 z-30 border-b border-risco bg-cal">
      <div className="largura flex h-16 items-center justify-between gap-4 lg:h-18">
        <button type="button" aria-label="Abrir menu" onClick={() => setMenu(true)} className="-ml-2 grid size-11 place-items-center xl:hidden">
          <Icone nome="menu" />
        </button>

        <Link href="/" aria-label={`${LOJA.nome}, página inicial`} className="max-xl:absolute max-xl:left-1/2 max-xl:-translate-x-1/2">
          <Marca className="w-[clamp(7.25rem,100vw_-_13rem,11.25rem)] sm:w-51" />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <Suspense fallback={<ListaDoMenu atual={null} modelos={modelos} />}>
            <MenuComPagina modelos={modelos} />
          </Suspense>
        </nav>

        <div className="-mr-2.5 flex items-center sm:gap-1 xl:gap-2.5">
          <LinkFavoritos />
          <Link href="/rastreio" aria-label="Acompanhar pedido" className="hidden size-11 place-items-center xl:grid">
            <Icone nome="pessoa" />
          </Link>
          <button
            type="button"
            aria-label="Buscar"
            aria-expanded={busca}
            onClick={() => setBusca(!busca)}
            className="grid size-11 place-items-center"
          >
            <Icone nome="lupa" />
          </button>
          <BotaoCarrinho />
        </div>
      </div>

      {busca && (
        <>
          <div className="absolute inset-x-0 top-full border-y border-risco bg-cal">
            <Form action="/produtos" role="search" onSubmit={() => setBusca(false)} className="largura flex h-19 items-center gap-4">
              <Icone nome="lupa" className="size-5" />
              <input
                type="search"
                name="busca"
                autoFocus
                required
                aria-label="Buscar produtos"
                placeholder="Pesquisar por…"
                className="h-full min-w-0 flex-1 font-titulo text-lg font-bold tracking-wide uppercase outline-none placeholder:text-cinza"
              />
              <button type="button" aria-label="Fechar busca" onClick={() => setBusca(false)} className="-mr-2.5 grid size-11 place-items-center">
                <Icone nome="fechar" className="size-5" />
              </button>
            </Form>
          </div>
          <div aria-hidden="true" onClick={() => setBusca(false)} className="absolute inset-x-0 top-[calc(100%+4.75rem)] h-dvh bg-tinta/40" />
        </>
      )}

      <MenuDoCelular aberto={menu} aoFechar={() => setMenu(false)} />
      <GavetaCarrinho />
    </header>
  );
}

/** Endereço da página aberta, para sublinhar o item certo do menu. */
function MenuComPagina({ modelos }: { modelos: Modelo[] }) {
  const caminho = usePathname();
  const categoria = useSearchParams().get("categoria");
  const pagina = caminho.startsWith("/produtos") ? "/produtos" : caminho;
  return <ListaDoMenu atual={caminho === "/produtos" && categoria ? `/produtos?categoria=${categoria}` : pagina} modelos={modelos} />;
}

function ListaDoMenu({ atual, modelos }: { atual: string | null; modelos: Modelo[] }) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <ul className="flex items-center gap-5.5">
      {MENU.filter((item) => item.href !== "/favoritos").map(({ nome, href }) => {
        const link = (
          <Link
            href={href}
            onClick={fechar}
            aria-current={href === atual ? "page" : undefined}
            className="relative inline-flex h-18 items-center font-largo text-sm leading-none font-black tracking-wide whitespace-nowrap uppercase italic after:absolute after:inset-x-0 after:bottom-5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-tinta after:transition-transform hover:after:scale-x-100 aria-[current]:after:scale-x-100"
          >
            {nome}
          </Link>
        );
        if (href !== "/produtos") return <li key={href}>{link}</li>;
        return (
          <li
            key={href}
            onMouseEnter={() => setAberto(true)}
            onMouseLeave={fechar}
            onFocus={() => setAberto(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) fechar();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") fechar();
            }}
          >
            {link}
            <div hidden={!aberto} className="absolute inset-x-0 top-full border-y border-risco bg-cal">
              <div className="mx-auto grid max-h-[calc(100dvh-12rem)] max-w-6xl grid-cols-[1fr_2fr_1fr] overflow-y-auto py-8">
                {CATEGORIAS_DO_MENU.map((coluna, i) => (
                  <div key={coluna.categoria} className={`flex gap-3 px-8 ${i > 0 ? "border-l border-risco" : ""}`}>
                    <Icone nome={coluna.icone} className="mt-0.5 size-5" />
                    <div className="flex-1">
                      <p className="largo text-sm leading-6">{coluna.nome}</p>
                      <Link href={coluna.href} onClick={fechar} className="flex items-center gap-1 pt-2 pb-1 text-sm font-bold text-oliva hover:underline">
                        Ver tudo
                        <Icone nome="direita" className="size-3.5" />
                      </Link>
                      <ul className={coluna.categoria === "ROUPAS" ? "columns-2 gap-8" : undefined}>
                        {modelos
                          .filter((m) => m.categoria === coluna.categoria)
                          .map(({ modelo }) => (
                            <li key={modelo} className="break-inside-avoid">
                              <Link href={enderecoDoModelo(modelo)} onClick={fechar} className="inline-flex min-h-8 items-center text-sm hover:underline">
                                {modelo}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function MenuDoCelular({ aberto, aoFechar }: { aberto: boolean; aoFechar: () => void }) {
  return (
    <Dialogo
      aberto={aberto}
      aoFechar={aoFechar}
      rotulo="Menu"
      className="gaveta-esquerda h-dvh w-[min(92vw,24rem)] overflow-y-auto bg-linear-to-b from-tinta from-70% to-[#23290a] text-cal"
    >
      <div className="flex min-h-full flex-col gap-4 p-5">
        <button type="button" aria-label="Fechar menu" onClick={aoFechar} className="-ml-2.5 grid size-11 place-items-center">
          <Icone nome="fechar" />
        </button>
        <p className="etiqueta flex items-center gap-2.5 tracking-[0.2em] text-prata before:h-0.5 before:w-5 before:bg-limao">{LOJA.nome}</p>
        <nav aria-label="Menu do celular">
          <ul>
            {MENU.map(({ nome, href, icone }) => (
              <li key={href} className="border-b border-fio">
                <Link href={href} onClick={aoFechar} className="largo flex min-h-13 items-center gap-4 text-lg hover:text-limao">
                  <Icone nome={icone} className="size-5 text-limao" />
                  {nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/rastreio" onClick={aoFechar} className="flex min-h-12 items-center justify-center gap-3 border border-prata/40 text-sm font-bold tracking-widest uppercase">
          <Icone nome="pessoa" className="size-5 text-limao" />
          Acompanhar pedido
        </Link>
        <div className="mt-auto pt-6">
          <Marca />
        </div>
      </div>
    </Dialogo>
  );
}

function LinkFavoritos() {
  const total = useFavoritos()?.length ?? 0;
  return (
    <Link href="/favoritos" aria-label="Favoritos" className="relative hidden size-11 place-items-center sm:grid">
      <Icone nome="coracao" />
      <Contador total={total} />
    </Link>
  );
}

function BotaoCarrinho() {
  const itens = useCarrinho();
  const total = itens?.reduce((soma, i) => soma + i.quantidade, 0) ?? 0;
  return (
    <button type="button" aria-label="Abrir carrinho" onClick={abrirCarrinho} className="relative grid size-11 place-items-center">
      <Icone nome="carrinho" />
      <Contador total={total}>{total === 1 ? "item" : "itens"}</Contador>
    </button>
  );
}

function Contador({ total, children }: { total: number; children?: ReactNode }) {
  if (total === 0) return null;
  return (
    <span className="absolute top-0.5 right-0 grid h-4.5 min-w-4.5 place-items-center bg-limao px-1 text-[0.6875rem] leading-none font-bold tabular-nums">
      {total}
      <span className="sr-only"> {children}</span>
    </span>
  );
}
