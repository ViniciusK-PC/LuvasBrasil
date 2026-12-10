import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Foto } from "@/componentes/foto";
import { Galeria } from "@/componentes/galeria";
import { Icone, type NomeDeIcone } from "@/componentes/icone";
import { PainelDeCompra } from "@/componentes/painel-de-compra";
import { Vitrine } from "@/componentes/vitrine";
import { api, apiOuNada } from "@/lib/api";
import { condicoes, selo } from "@/lib/preco";
import { enderecoDaCategoria } from "@/lib/navegacao";
import { CATEGORIAS, CORTES, FRASES_DO_CORTE, LINHAS, tipoDoProduto } from "@/lib/rotulos";
import type { Pagina, ProdutoDetalhe, ProdutoResumo } from "@/lib/tipos";

const buscar = cache((slug: string) => apiOuNada<ProdutoDetalhe>(`/api/produtos/${encodeURIComponent(slug)}`, { guardar: true }));

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const p = await buscar((await params).slug);
  return p ? { title: p.nome, description: p.descricao.slice(0, 160) || undefined } : {};
}

const GARANTIAS: { icone: NomeDeIcone; titulo: string; frase: string }[] = [
  { icone: "escudo", titulo: "Original", frase: "Direto da marca" },
  { icone: "cartao", titulo: "Pagamento", frase: "Combinado com você" },
  { icone: "caminhao", titulo: "Seu pedido", frase: "Acompanhe pelo site" },
];

export default async function PaginaProduto({ params }: PageProps<"/produtos/[slug]">) {
  const p = await buscar((await params).slug);
  if (!p) notFound();

  // Uma cor de cada modelo, para não encher a vitrine com a mesma luva.
  const daCategoria = await api<Pagina<ProdutoResumo>>(`/api/produtos?porPagina=14&umPorModelo=true&categoria=${p.categoria}`, {
    guardar: true,
  });
  const outros = daCategoria.itens.filter((o) => o.slug !== p.slug && !p.cores.some((c) => c.slug === o.slug)).slice(0, 12);

  const estoque = p.tamanhos.reduce((soma, t) => soma + t.estoque, 0);
  const { desconto } = condicoes(p.precoCentavos, p.precoPromocionalCentavos);

  return (
    <>
      <div className="largura grid gap-x-20 gap-y-7 pt-8 pb-16 [grid-template-areas:'topo'_'galeria'_'compra'_'texto'] lg:grid-cols-[minmax(0,1.86fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto] lg:pt-12 lg:[grid-template-areas:'galeria_topo'_'galeria_compra'_'texto_compra']">
        <div className="flex min-w-0 flex-col [grid-area:topo]">
          <nav aria-label="Você está em" className="etiqueta flex gap-2 truncate border-b border-risco pb-4 leading-normal! font-normal! text-cinza">
            <Link href="/" className="hover:text-tinta hover:underline">
              Início
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={enderecoDaCategoria(p.categoria)} className="hover:text-tinta hover:underline">
              {CATEGORIAS[p.categoria]}
            </Link>
            <span aria-hidden="true">·</span>
            <span aria-current="page" className="truncate">
              {p.nome}
            </span>
          </nav>
          <p className="etiqueta flex items-center gap-2 pt-4 pb-2 text-xs tracking-[0.1em] text-cinza before:size-2.25 before:bg-limao">{tipoDoProduto(p)}</p>
          <h1 className="titulo text-4xl text-balance after:mt-3.5 after:block after:h-1 after:w-11 after:bg-limao">{p.nome}</h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-3 text-sm">
            <span
              className={`etiqueta flex items-center gap-2 border px-2.5 py-2 before:size-2 before:rounded-full before:bg-current ${estoque > 0 ? "border-verde/25 bg-verde/8 text-verde" : "border-risco bg-neblina text-cinza"}`}
            >
              {estoque > 0 ? "Em estoque" : "Esgotado"}
            </span>
            <span className="border-l border-risco pl-3 text-cinza">
              Marca{" "}
              <Link href={`/produtos?marca=${encodeURIComponent(p.marca)}`} className="link text-tinta">
                {p.marca}
              </Link>
            </span>
          </div>
        </div>

        <div className="min-w-0 [grid-area:galeria]">
          <Galeria imagens={p.imagens} nome={p.nome} categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} selo={selo(desconto)} />
        </div>

        <div className="flex min-w-0 flex-col gap-7 [grid-area:compra]">
          {p.cores.length > 1 && <Cores produto={p} />}
          <PainelDeCompra key={p.slug} produto={p} />
          <ul className="grid grid-cols-3 gap-2">
            {GARANTIAS.map(({ icone, titulo, frase }) => (
              <li key={titulo} className="flex flex-col items-center gap-1.5 border-t-3 border-limao bg-neblina px-2 py-4 text-center">
                <Icone nome={icone} />
                <span className="etiqueta leading-tight">{titulo}</span>
                <span className="text-xs text-cinza">{frase}</span>
              </li>
            ))}
          </ul>
        </div>

        {p.descricao && (
          <section aria-labelledby="titulo-descricao" className="[grid-area:texto] lg:pt-8">
            <h2 id="titulo-descricao" className="titulo pb-5 text-2xl not-italic">
              Sobre o produto
            </h2>
            <p className="max-w-prose leading-relaxed whitespace-pre-line">{p.descricao}</p>
          </section>
        )}
      </div>

      {p.categoria === "LUVAS" && <FichaTecnica produto={p} />}
      <div className="pt-6">
        <Vitrine titulo="Veja também" produtos={outros} total={outros.length} href={enderecoDaCategoria(p.categoria)} />
      </div>
    </>
  );
}

function Cores({ produto: p }: { produto: ProdutoDetalhe }) {
  return (
    <section aria-label="Cores">
      <h2 className="titulo marcador flex items-center gap-2.5 pb-4 text-base after:h-px after:flex-1 after:bg-risco">
        {p.tamanhos.length > 1 ? "Escolha sua cor e tamanho" : "Escolha sua opção"}
      </h2>
      <ul className="sem-barra flex gap-2 overflow-x-auto lg:flex-wrap">
        {p.cores.map((c) => {
          const aberta = c.slug === p.slug;
          return (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`/produtos/${c.slug}`}
                scroll={false}
                aria-current={aberta ? "page" : undefined}
                className={`relative block overflow-hidden ${p.cores.length > 8 ? "size-15.5" : "h-18.5 w-19.5"} ${aberta ? "border-2 border-tinta" : "border border-risco hover:border-tinta"}`}
              >
                <Foto src={c.imagem} nome={c.nome} categoria={p.categoria} cor1={c.corPrimaria} cor2={c.corSecundaria} sizes="78px" />
                {aberta && (
                  <span className="absolute inset-x-0 bottom-0 bg-tinta py-1 text-center text-[0.5625rem] leading-none font-bold text-limao uppercase">
                    {p.cores.length > 8 ? "Aberta" : "Selecionada"}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function FichaTecnica({ produto: p }: { produto: ProdutoDetalhe }) {
  const itens: { icone: NomeDeIcone; parte: string; valor: string; frase: string }[] = [
    ...(p.linha ? [{ icone: "estrela" as const, parte: "Linha", valor: LINHAS[p.linha], frase: tipoDoProduto(p) }] : []),
    ...(p.corte ? [{ icone: "tesoura" as const, parte: "Corte", valor: CORTES[p.corte], frase: FRASES_DO_CORTE[p.corte] }] : []),
    ...(p.palma ? [{ icone: "mao" as const, parte: "Palma", valor: p.palma, frase: "Onde a bola encosta" }] : []),
    ...(p.protecaoDedos
      ? [{ icone: "escudo" as const, parte: "Dedos", valor: "Com proteção", frase: "Hastes que seguram o dedo no chute forte" }]
      : []),
  ];
  if (itens.length === 0) return null;

  return (
    <section aria-labelledby="titulo-ficha" className="bg-tinta py-14 text-cal">
      <div className="largura flex flex-col gap-9 sm:px-[clamp(1rem,5vw,4.25rem)]">
        <div className="border-l-6 border-limao pl-4">
          <h2 id="titulo-ficha" className="titulo text-3xl sm:text-4xl">
            A luva por inteiro
          </h2>
          <p className="etiqueta pt-2.5 text-limao">{p.nome}</p>
        </div>
        <dl className={`grid gap-3 sm:grid-cols-2 ${["", "", "", "lg:grid-cols-3", "lg:grid-cols-4"][itens.length]}`}>
          {itens.map(({ icone, parte, valor, frase }) => (
            <div key={parte} className="flex flex-col gap-2.5 border border-fio border-t-3 border-t-limao bg-carvao p-5">
              <Icone nome={icone} className="size-7 text-limao" />
              <dt className="etiqueta pt-2 text-prata">{parte}</dt>
              <dd className="titulo text-2xl">{valor}</dd>
              <dd className="text-sm text-prata">{frase}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
