"use client";

import { useState, useTransition, type ChangeEvent } from "react";
import { definirCapa, enviarFotos, removerFoto } from "@/app/admin/acoes";
import { FotoDoProduto } from "@/componentes/foto-do-produto";
import { prepararFotos, TIPOS_DE_FOTO } from "@/lib/fotos";
import type { Falha, ProdutoAdmin } from "@/lib/tipos";

export function Fotos({ produto }: { produto: ProdutoAdmin }) {
  const [erro, setErro] = useState<string | null>(null);
  const [ocupado, iniciar] = useTransition();

  function rodar(acao: () => Promise<Falha | null>) {
    iniciar(async () => setErro((await acao())?.mensagem ?? null));
  }

  function enviar(evento: ChangeEvent<HTMLInputElement>) {
    const fotos = [...(evento.target.files ?? [])];
    evento.target.value = "";
    if (fotos.length === 0) return;
    rodar(async () => {
      const envio = await prepararFotos(fotos);
      return envio instanceof FormData ? enviarFotos(produto.id, envio) : envio;
    });
  }

  return (
    <section aria-labelledby="titulo-fotos" className="flex flex-col gap-4 bg-neblina p-6">
      <h2 id="titulo-fotos" className="text-xl font-bold">
        Fotos
      </h2>
      <ul className="flex flex-wrap gap-4">
        {produto.imagens.map((foto, i) => (
          <li key={foto.id} className="flex w-36 flex-col gap-1">
            <div className="relative aspect-square overflow-hidden bg-cal">
              <FotoDoProduto src={foto.url} alt={`Foto ${i + 1} de ${produto.nome}`} fill sizes="144px" className="object-contain" />
            </div>
            <div className="flex justify-between text-sm">
              {i === 0 ? (
                <span className="py-2 font-semibold">Capa</span>
              ) : (
                <button type="button" className="link py-2" disabled={ocupado} onClick={() => rodar(() => definirCapa(produto.id, foto.id))}>
                  Usar de capa
                </button>
              )}
              <button type="button" className="link py-2 text-erro" disabled={ocupado} onClick={() => rodar(() => removerFoto(produto.id, foto.id))}>
                Remover
              </button>
            </div>
          </li>
        ))}
        {produto.imagens.length < 12 && (
          <li>
            <label className="grid size-36 place-items-center border-2 border-dashed border-cinza/50 p-3 text-center font-semibold hover:bg-cal has-focus-visible:outline-3 has-focus-visible:outline-tinta">
              {ocupado ? "Enviando…" : "Adicionar fotos"}
              <input type="file" accept={TIPOS_DE_FOTO} multiple disabled={ocupado} onChange={enviar} className="sr-only" />
            </label>
          </li>
        )}
      </ul>
      <p className="text-sm text-cinza">
        JPG, PNG ou WebP. A primeira foto é a capa. Sem foto, a loja mostra um desenho.
      </p>
      {erro && (
        <p role="alert" className="font-semibold text-erro">
          {erro}
        </p>
      )}
    </section>
  );
}
