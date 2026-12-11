"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { criarProduto, editarProduto, type DadosProduto } from "@/app/admin/acoes";
import { dinheiroParaCampo, lerDinheiro } from "@/lib/formato";
import { prepararFotos, TIPOS_DE_FOTO } from "@/lib/fotos";
import { CATEGORIAS, CORTES, LINHAS, TIPOS, tiposDe } from "@/lib/rotulos";
import type { Categoria, Corte, Falha, Linha, ProdutoAdmin, Tipo } from "@/lib/tipos";
import { Campo, CampoEscolha, CampoTexto } from "../campo";
import { Luva } from "../luva";

type LinhaTamanho = { chave: number; tamanho: string; estoque: string };

const TAMANHOS_INICIAIS = ["7", "8", "9", "10"];

export function FormularioProduto({ produto, tipoInicial = "LUVA" }: { produto?: ProdutoAdmin; tipoInicial?: Tipo }) {
  const [falha, setFalha] = useState<Falha | null>(null);
  const [salvando, iniciar] = useTransition();
  const [tipo, setTipo] = useState<Tipo>(produto?.tipo ?? tipoInicial);
  const luva = tipo === "LUVA";
  const [cor1, setCor1] = useState(produto?.corPrimaria ?? "#ffe14a");
  const [cor2, setCor2] = useState(produto?.corSecundaria ?? "#17181c");
  const [tamanhos, setTamanhos] = useState<LinhaTamanho[]>(() =>
    produto
      ? produto.tamanhos.map((t) => ({ chave: t.id, tamanho: t.tamanho, estoque: String(t.estoque) }))
      : TAMANHOS_INICIAIS.map((tamanho, i) => ({ chave: -i - 1, tamanho, estoque: "0" })),
  );

  function mudarTamanho(chave: number, dados: Partial<LinhaTamanho>) {
    setTamanhos((lista) => lista.map((t) => (t.chave === chave ? { ...t, ...dados } : t)));
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const f = new FormData(evento.currentTarget);
    const texto = (nome: string) => String(f.get(nome) ?? "").trim();

    const erros: Record<string, string> = {};
    const preco = lerDinheiro(texto("precoCentavos"));
    if (!preco) erros.precoCentavos = "Informe um preço, como 149,90";
    const promocaoDigitada = texto("precoPromocionalCentavos");
    const promocao = promocaoDigitada ? lerDinheiro(promocaoDigitada) : null;
    if (promocaoDigitada && !promocao) erros.precoPromocionalCentavos = "Informe um preço, como 119,90";
    if (tamanhos.some((t) => !t.tamanho.trim())) erros.variacoes = "Preencha ou tire o tamanho em branco.";
    if (tamanhos.some((t) => !/^\d{1,4}$/.test(t.estoque.trim()))) erros.variacoes = "O estoque precisa ser um número inteiro.";
    if (Object.keys(erros).length > 0) {
      setFalha({ mensagem: "Confira os campos destacados.", erros });
      return;
    }

    const dados: DadosProduto = {
      nome: texto("nome"),
      marca: texto("marca"),
      modelo: texto("modelo") || null,
      descricao: texto("descricao"),
      tipo,
      linha: (texto("linha") || null) as Linha | null,
      corte: (texto("corte") || null) as Corte | null,
      palma: texto("palma"),
      protecaoDedos: f.has("protecaoDedos"),
      precoCentavos: preco!,
      precoPromocionalCentavos: promocao,
      corPrimaria: cor1,
      corSecundaria: cor2,
      destaque: f.has("destaque"),
      ativo: f.has("ativo"),
      variacoes: tamanhos.map((t) => ({ tamanho: t.tamanho.trim(), estoque: Number(t.estoque) })),
    };
    const fotos = f.getAll("fotos").filter((foto): foto is File => foto instanceof File && foto.size > 0);

    iniciar(async () => {
      if (produto) return setFalha(await editarProduto(produto.id, dados));
      const envio = await prepararFotos(fotos);
      setFalha(envio instanceof FormData ? await criarProduto(dados, envio) : envio);
    });
  }

  const erros = falha?.erros ?? {};
  const erroTamanhos = Object.entries(erros).find(([campo]) => campo.startsWith("variacoes"))?.[1];

  return (
    <form onSubmit={enviar} noValidate className="flex max-w-3xl flex-col gap-10">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="pb-4 text-xl font-bold">Informações</legend>
        <Campo rotulo="Nome" nome="nome" defaultValue={produto?.nome} maxLength={120} erro={erros.nome} />
        <Campo rotulo="Marca" nome="marca" defaultValue={produto?.marca} maxLength={60} erro={erros.marca} />
        <Campo
          rotulo="Modelo (opcional)"
          nome="modelo"
          defaultValue={produto?.modelo ?? ""}
          maxLength={60}
          erro={erros.modelo}
          dica="Use o mesmo modelo nos produtos que só mudam de cor. A loja mostra um como opção do outro."
        />
        <CampoEscolha
          rotulo="Categoria"
          nome="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as Tipo)}
          erro={erros.tipo}
        >
          {(Object.keys(CATEGORIAS) as Categoria[]).map((categoria) => (
            <optgroup key={categoria} label={CATEGORIAS[categoria]}>
              {tiposDe(categoria).map((opcao) => (
                <option key={opcao} value={opcao}>
                  {TIPOS[opcao].nome}
                </option>
              ))}
            </optgroup>
          ))}
        </CampoEscolha>
        {luva && (
          <>
            <CampoEscolha rotulo="Linha" nome="linha" defaultValue={produto ? (produto.linha ?? "") : "PROFISSIONAL"} erro={erros.linha}>
              <option value="">Não informar</option>
              <Opcoes de={LINHAS} />
            </CampoEscolha>
            <CampoEscolha rotulo="Corte" nome="corte" defaultValue={produto?.corte ?? ""} erro={erros.corte}>
              <option value="">Não informar</option>
              <Opcoes de={CORTES} />
            </CampoEscolha>
            <Campo rotulo="Palma (opcional)" nome="palma" defaultValue={produto?.palma} maxLength={120} erro={erros.palma} dica="Material e espessura, como “látex 4 mm”." />
            <Marcar nome="protecaoDedos" rotulo="Tem proteção nos dedos" padrao={produto?.protecaoDedos ?? false} />
          </>
        )}
        <CampoTexto rotulo="Descrição" nome="descricao" defaultValue={produto?.descricao} maxLength={4000} erro={erros.descricao} className="sm:col-span-2" />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="pb-4 text-xl font-bold">Preço</legend>
        <Campo rotulo="Preço (R$)" nome="precoCentavos" inputMode="decimal" defaultValue={dinheiroParaCampo(produto?.precoCentavos)} erro={erros.precoCentavos} />
        <Campo
          rotulo="Preço promocional (opcional)"
          nome="precoPromocionalCentavos"
          inputMode="decimal"
          defaultValue={dinheiroParaCampo(produto?.precoPromocionalCentavos)}
          erro={erros.precoPromocionalCentavos}
          dica="Deixe vazio para vender pelo preço normal."
        />
      </fieldset>

      <fieldset>
        <legend className="pb-4 text-xl font-bold">Tamanhos e estoque</legend>
        <div className="flex flex-col items-start gap-3">
          {tamanhos.map((t) => (
            <div key={t.chave} className="flex flex-wrap items-center gap-3">
              <input
                aria-label="Tamanho"
                value={t.tamanho}
                maxLength={5}
                onChange={(e) => mudarTamanho(t.chave, { tamanho: e.target.value })}
                className="campo w-24 font-bold"
              />
              <input
                aria-label={`Estoque do tamanho ${t.tamanho}`}
                value={t.estoque}
                inputMode="numeric"
                maxLength={4}
                onChange={(e) => mudarTamanho(t.chave, { estoque: e.target.value })}
                className="campo w-24"
              />
              <span className="text-cinza">em estoque</span>
              <button type="button" className="link min-h-11" onClick={() => setTamanhos((l) => l.filter((x) => x.chave !== t.chave))}>
                Tirar<span className="sr-only"> tamanho {t.tamanho}</span>
              </button>
            </div>
          ))}
          <button
            type="button"
            className="botao-linha"
            onClick={() => setTamanhos((l) => [...l, { chave: -Date.now(), tamanho: "", estoque: "0" }])}
          >
            Adicionar tamanho
          </button>
          {erroTamanhos && <p className="font-semibold text-erro">{erroTamanhos}</p>}
        </div>
      </fieldset>

      <fieldset>
        <legend className="pb-4 text-xl font-bold">Aparência</legend>
        <div className="flex flex-wrap items-center gap-8">
          {luva && (
            <div className="size-36 bg-neblina p-3">
              <Luva cor1={cor1} cor2={cor2} className="size-full" />
            </div>
          )}
          <div className="flex flex-col gap-3">
            <Cor rotulo="Cor principal" valor={cor1} aoMudar={setCor1} />
            <Cor rotulo="Cor dos detalhes" valor={cor2} aoMudar={setCor2} />
            <p className="max-w-xs text-sm text-cinza">A cor principal entra no filtro de cores da loja. As duas pintam o desenho que aparece enquanto a luva não tem foto.</p>
          </div>
        </div>
        {!produto && (
          <div className="pt-6">
            <Campo
              rotulo="Fotos (opcional)"
              nome="fotos"
              type="file"
              accept={TIPOS_DE_FOTO}
              multiple
              dica="JPG, PNG ou WebP, até 12. A primeira é a capa."
            />
          </div>
        )}
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="pb-2 text-xl font-bold">Vitrine</legend>
        <Marcar nome="ativo" rotulo="Mostrar na loja" padrao={produto?.ativo ?? true} />
        <Marcar nome="destaque" rotulo="Colocar nos destaques da página inicial" padrao={produto?.destaque ?? false} />
      </fieldset>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-risco bg-cal py-4">
        <button className="botao" disabled={salvando}>
          {salvando ? "Salvando…" : produto ? "Salvar alterações" : "Cadastrar produto"}
        </button>
        <Link href={`/admin?tipo=${produto?.tipo ?? tipoInicial}`} className="botao-linha">
          Cancelar
        </Link>
        {falha && (
          <p role="alert" className="font-semibold text-erro">
            {falha.mensagem}
          </p>
        )}
      </div>
    </form>
  );
}

function Opcoes({ de }: { de: Record<string, string> }) {
  return Object.entries(de).map(([valor, nome]) => (
    <option key={valor} value={valor}>
      {nome}
    </option>
  ));
}

function Marcar({ nome, rotulo, padrao }: { nome: string; rotulo: string; padrao: boolean }) {
  return (
    <label className="flex min-h-11 items-center gap-3 sm:self-start sm:pt-7 [fieldset.flex>&]:pt-0">
      <input type="checkbox" name={nome} defaultChecked={padrao} className="size-5 accent-tinta" />
      {rotulo}
    </label>
  );
}

function Cor({ rotulo, valor, aoMudar }: { rotulo: string; valor: string; aoMudar: (cor: string) => void }) {
  return (
    <label className="flex items-center gap-3">
      <input type="color" value={valor} onChange={(e) => aoMudar(e.target.value)} className="h-11 w-14 cursor-pointer" />
      {rotulo}
    </label>
  );
}
