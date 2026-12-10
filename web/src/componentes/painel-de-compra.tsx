"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { abrirCarrinho, adicionar } from "@/lib/carrinho";
import { alternarFavorito, useFavoritos } from "@/lib/favoritos";
import { dinheiro } from "@/lib/formato";
import { condicoes, TEM_PIX } from "@/lib/preco";
import { tamanhoUnico } from "@/lib/tamanho";
import type { ProdutoDetalhe } from "@/lib/tipos";
import { BlocoDePreco } from "./bloco-de-preco";
import { EscolhaTamanho } from "./escolha-tamanho";
import { Foto } from "./foto";
import { Icone } from "./icone";
import { Quantidade } from "./quantidade";
import { TabelaDeMedidas } from "./tabela-de-medidas";

const BOTAO_CINZA =
  "flex min-h-11 items-center justify-center gap-2 border border-risco bg-neblina px-2 text-[0.6875rem] font-bold tracking-wide uppercase hover:border-tinta";

/** Tamanho, preço e botões da página do produto, com a barra que acompanha a rolagem. */
export function PainelDeCompra({ produto: p }: { produto: ProdutoDetalhe }) {
  const router = useRouter();
  const disponiveis = p.tamanhos.filter((t) => t.estoque > 0);
  const [id, setId] = useState<number | null>(tamanhoUnico(p.tamanhos));
  const [quantidade, setQuantidade] = useState(1);
  const [falta, setFalta] = useState(false);
  const [barra, setBarra] = useState(false);
  const botoes = useRef<HTMLDivElement>(null);
  const tamanhos = useRef<HTMLDivElement>(null);
  const favorito = useFavoritos()?.includes(p.slug) ?? false;

  const escolhido = p.tamanhos.find((t) => t.id === id);
  const esgotado = disponiveis.length === 0;
  const luva = p.categoria === "LUVAS";
  const { venda, pix } = condicoes(p.precoCentavos, p.precoPromocionalCentavos);

  useEffect(() => {
    if (!botoes.current) return;
    // A área vigiada se estende para baixo da tela, então sair dela só pode ser por cima.
    // Sem isso, um pulo direto para o fim da página (tecla End) não dispara o aviso.
    const vigia = new IntersectionObserver(([e]) => setBarra(!e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" });
    vigia.observe(botoes.current);
    return () => vigia.disconnect();
  }, []);

  function escolher(novo: number) {
    setId(novo);
    setQuantidade(1);
    setFalta(false);
  }

  function comprar(irParaFinalizar: boolean) {
    if (!escolhido) {
      setFalta(true);
      tamanhos.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    adicionar(escolhido.id, quantidade, escolhido.estoque);
    if (irParaFinalizar) router.push("/finalizar");
    else abrirCarrinho();
  }

  function compartilhar() {
    const texto = `${p.nome}: ${location.origin}/produtos/${p.slug}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  }

  return (
    <div className="flex flex-col gap-6">
      {!esgotado && (
        <div ref={tamanhos}>
          <EscolhaTamanho tamanhos={p.tamanhos} escolhido={id} aoEscolher={escolher} erro={falta} />
        </div>
      )}

      <BlocoDePreco preco={p.precoCentavos} promocional={p.precoPromocionalCentavos} />

      <div className={`grid gap-2 ${luva ? "grid-cols-2" : ""}`}>
        {luva && <TabelaDeMedidas className={BOTAO_CINZA} />}
        <button type="button" onClick={compartilhar} className={BOTAO_CINZA}>
          <Icone nome="whatsapp" className="size-5 text-verde" />
          Compartilhar
        </button>
      </div>

      {escolhido && escolhido.estoque > 1 && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold uppercase">Quantidade</span>
          <Quantidade valor={quantidade} maximo={escolhido.estoque} aoMudar={setQuantidade} />
        </div>
      )}

      <div ref={botoes} className="flex flex-col gap-3.5">
        {esgotado ? (
          <p className="titulo border-2 border-risco p-5 text-center text-lg text-cinza">Esgotado no momento</p>
        ) : (
          <>
            <button type="button" onClick={() => comprar(false)} className={`botao min-h-14.5 font-titulo text-base italic ${escolhido ? "" : "text-cal"}`}>
              {escolhido ? "Adicionar ao carrinho" : "Selecionar tamanho para prosseguir"}
            </button>
            <button type="button" onClick={() => comprar(true)} className="botao-linha min-h-13 font-titulo text-base italic">
              Compre já
            </button>
          </>
        )}
        <button
          type="button"
          aria-pressed={favorito}
          onClick={() => alternarFavorito(p.slug)}
          className="flex min-h-12 items-center justify-center gap-2 border border-tinta text-xs font-bold tracking-wide uppercase hover:bg-neblina aria-pressed:bg-limao"
        >
          <Icone nome="coracao" className={`size-5 ${favorito ? "fill-tinta" : ""}`} />
          {favorito ? "Nos seus favoritos" : "Salvar nos favoritos"}
        </button>
      </div>

      {barra && !esgotado && (
        <div data-barra className="fixed inset-x-0 bottom-0 z-20 border-t border-risco bg-cal shadow-[0_-4px_16px_rgb(0_0_0/0.08)]">
          <div className="largura flex min-h-17 items-center gap-4 py-2.5">
            <span className="relative hidden h-12 w-10 shrink-0 sm:block">
              <Foto src={p.imagens[0] ?? null} nome="" categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} sizes="40px" />
            </span>
            <span className="hidden min-w-0 flex-col gap-1 sm:flex">
              <span className="titulo truncate text-[0.9375rem]">{p.nome}</span>
              <span className="text-sm tabular-nums">
                <strong>{dinheiro(venda)}</strong>
                {TEM_PIX && <span className="text-xs text-cinza"> ou {dinheiro(pix)} no Pix</span>}
              </span>
            </span>
            <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
              <span className="etiqueta hidden tracking-[0.1em] lg:block">Tamanho</span>
              <div role="group" aria-label="Tamanho" className="sem-barra flex min-w-0 gap-1.5 overflow-x-auto max-sm:flex-1">
                {p.tamanhos.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    disabled={t.estoque === 0}
                    aria-pressed={t.id === id}
                    onClick={() => escolher(t.id)}
                    className="grid h-11 min-w-11 shrink-0 place-items-center border border-risco px-1.5 text-sm font-bold tabular-nums hover:border-tinta disabled:text-prata disabled:line-through disabled:hover:border-risco aria-pressed:border-tinta aria-pressed:bg-tinta aria-pressed:text-limao"
                  >
                    {t.tamanho}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => comprar(false)} className="botao titulo shrink-0 px-6 text-base">
                Comprar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
