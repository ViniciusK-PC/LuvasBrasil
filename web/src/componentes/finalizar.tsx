"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { finalizarPedido } from "@/app/(loja)/acoes";
import { esvaziar } from "@/lib/carrinho";
import { dinheiro } from "@/lib/formato";
import { precoNoPix, TEM_PIX } from "@/lib/preco";
import { UFS } from "@/lib/rotulos";
import type { Falha } from "@/lib/tipos";
import { Campo, CampoEscolha } from "./campo";
import { useCarrinhoConferido } from "./use-carrinho-conferido";
import { Vazio } from "./vazio";

export function Finalizar() {
  const router = useRouter();
  const { linhas, total, erro } = useCarrinhoConferido();
  const [falha, setFalha] = useState<Falha | null>(null);
  const [feito, setFeito] = useState(false);
  const [enviando, iniciar] = useTransition();

  if (erro) return <p role="alert" className=" bg-erro-fundo p-5 text-erro">{erro}</p>;
  if (!linhas || feito) return <p className="text-cinza">{feito ? "Abrindo seu pedido…" : "Carregando o carrinho…"}</p>;
  if (linhas.length === 0) {
    return <Vazio inicio="Seu carrinho está" destaque="vazio" frase="Escolha seus produtos e volte aqui para finalizar." />;
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const itens = linhas!.map(({ variacaoId, quantidade }) => ({ variacaoId, quantidade }));
    iniciar(async () => {
      const r = await finalizarPedido(formulario, itens, total);
      if (!r.ok) {
        setFalha(r.falha);
        return;
      }
      setFeito(true);
      esvaziar();
      router.replace(`/pedido/${r.dados.codigo}`);
    });
  }

  const erros = falha?.erros ?? {};

  return (
    <form onSubmit={enviar} noValidate className="grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-10">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="titulo pb-4 text-2xl">Seus dados</legend>
          <Campo rotulo="Nome completo" nome="nome" autoComplete="name" erro={erros.nome} className="sm:col-span-2" />
          <Campo rotulo="E-mail" nome="email" type="email" autoComplete="email" erro={erros.email} />
          <Campo rotulo="Telefone com DDD" nome="telefone" type="tel" autoComplete="tel-national" erro={erros.telefone} />
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-6">
          <legend className="titulo pb-4 text-2xl">Entrega</legend>
          <Campo rotulo="CEP" nome="cep" inputMode="numeric" autoComplete="postal-code" maxLength={9} erro={erros.cep} className="sm:col-span-2" />
          <Campo rotulo="Rua" nome="rua" autoComplete="address-line1" erro={erros.rua} className="sm:col-span-4" />
          <Campo rotulo="Número" nome="numero" erro={erros.numero} className="sm:col-span-2" />
          <Campo rotulo="Complemento (opcional)" nome="complemento" autoComplete="address-line2" erro={erros.complemento} className="sm:col-span-4" />
          <Campo rotulo="Bairro" nome="bairro" autoComplete="address-level3" erro={erros.bairro} className="sm:col-span-2" />
          <Campo rotulo="Cidade" nome="cidade" autoComplete="address-level2" erro={erros.cidade} className="sm:col-span-3" />
          <CampoEscolha rotulo="Estado" nome="uf" autoComplete="address-level1" defaultValue="" erro={erros.uf} className="sm:col-span-1">
            <option value="" disabled />
            {UFS.map((uf) => (
              <option key={uf}>{uf}</option>
            ))}
          </CampoEscolha>
        </fieldset>
      </div>

      <aside className="flex flex-col gap-4 border-t-4 border-limao bg-neblina p-6" aria-label="Resumo do pedido">
        <ul className="flex flex-col gap-3">
          {linhas.map((l) => (
            <li key={l.variacaoId} className="flex justify-between gap-4">
              <span>
                {l.quantidade} × {l.nome}
                <span className="block text-sm text-cinza">Tamanho {l.tamanho}</span>
              </span>
              <span className="tabular-nums">{dinheiro(l.precoCentavos * l.quantidade)}</span>
            </li>
          ))}
        </ul>
        <p className="flex items-baseline justify-between border-t border-risco pt-4">
          Total
          <span className="titulo text-3xl tabular-nums">{dinheiro(total)}</span>
        </p>
        {TEM_PIX && (
          <p className="bg-limao px-3 py-2 text-center">
            ou <strong className="tabular-nums">{dinheiro(precoNoPix(total))}</strong> no Pix
          </p>
        )}
        <p className="text-sm text-cinza">Frete e pagamento são combinados com você depois do pedido.</p>
        {falha && (
          <p role="alert" className=" bg-erro-fundo p-3 font-semibold text-erro">
            {falha.mensagem}{" "}
            {Object.keys(erros).length === 0 && (
              <Link href="/carrinho" className="link">
                Ver carrinho
              </Link>
            )}
          </p>
        )}
        <button className="botao" disabled={enviando}>
          {enviando ? "Enviando…" : "Fazer pedido"}
        </button>
      </aside>
    </form>
  );
}
