import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Abertura, SobreAMarca } from "@/componentes/catalogo/abertura";
import { ContatoDaN1 } from "@/componentes/catalogo/contato";
import { Goleiros } from "@/componentes/catalogo/goleiros";
import { LinhaDoCatalogo } from "@/componentes/catalogo/linha";
import { NavegacaoDoCatalogo, type Parte } from "@/componentes/catalogo/navegacao";
import { CartaoDoCatalogo, FichaTecnica, FotoDoCatalogo, Grade, TabelaDeTamanho, TituloDaParte } from "@/componentes/catalogo/pecas";
import { Treino } from "@/componentes/catalogo/treino";
import { api } from "@/lib/api";
import { FICHA_DAS_BOLAS, GUIA, MODELO_DAS_BOLAS, montarLinhas, montarRoupas, TEXTO_DAS_BOLAS } from "@/lib/catalogo";
import type { Pagina, ProdutoResumo } from "@/lib/tipos";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "O catálogo completo da N1 Goalkeeper: luvas, roupas, bolas e acessórios, com ficha técnica, guia de tamanho e cores.",
};

/** Espaço para o título não parar embaixo do cabeçalho. */
const PARTE = "scroll-mt-22 lg:scroll-mt-26";

/** A API entrega no máximo 48 produtos por vez. */
async function buscarTodos() {
  const buscar = (pagina: number) => api<Pagina<ProdutoResumo>>(`/api/produtos?porPagina=48&pagina=${pagina}`, { guardar: true });
  const primeira = await buscar(1);
  const outras = await Promise.all(Array.from({ length: Math.max(primeira.totalPaginas - 1, 0) }, (_, i) => buscar(i + 2)));
  return [primeira, ...outras].flatMap((p) => p.itens);
}

export default async function PaginaCatalogo() {
  const produtos = await buscarTodos();
  const linhas = montarLinhas(produtos.filter((p) => p.categoria === "LUVAS"));
  const roupas = montarRoupas(produtos.filter((p) => p.categoria === "ROUPAS"));
  const bolas = produtos.filter((p) => p.modelo === MODELO_DAS_BOLAS);
  const acessorios = produtos.filter((p) => p.categoria === "ACESSORIOS" && p.modelo !== MODELO_DAS_BOLAS);

  const partes: (Parte & { tem: boolean })[] = [
    { id: "inicio", nome: "Início", icone: "casa", tem: true },
    { id: "goleiros", nome: "Goleiros", icone: "pessoa", tem: true },
    { id: "luvas", nome: "Luvas", icone: "mao", tem: linhas.length > 0 },
    { id: "roupas", nome: "Roupas", icone: "camisa", tem: roupas.length > 0 },
    { id: "bolas", nome: "Bolas", icone: "bola", tem: bolas.length > 0 },
    { id: "contato", nome: "Contato", icone: "carta", tem: true },
  ];

  return (
    <>
      <Abertura />

      <div className="largura flex flex-col gap-16 pt-12 pb-12 sm:gap-24 sm:pt-20">
        <SobreAMarca />
        <Goleiros />

        <section id="guia" data-parte="luvas" aria-labelledby="titulo-guia" className={`flex flex-col gap-10 ${PARTE}`}>
          <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[7fr_4fr]">
            <div className="flex max-w-2xl flex-col gap-5">
              <TituloDaParte id="titulo-guia" titulo="Guia de luva" frase="Escolha a que combina com a sua mão e o seu jogo." />
              <p className="text-lg leading-relaxed">
                O campo e o clima mudam tudo. Veja se você joga em grama natural ou sintética, no seco ou no molhado, e se a luva é só para
                treino ou também para jogo.
              </p>
              <p className="text-lg leading-relaxed">
                A palma é o que mais conta. O dorso protege e deixa a mão respirar. O punho e o fechamento seguram a luva no lugar.
              </p>
            </div>
            <span className="relative block aspect-4/3 overflow-hidden bg-neblina">
              <Image src="/n1/guia.webp" alt="" fill sizes="(min-width: 48rem) 34vw, 92vw" className="object-cover" />
            </span>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {GUIA.map(({ titulo, itens }) => (
              <div key={titulo}>
                <h3 className="titulo border-b-4 border-tinta pb-3 text-2xl">{titulo}</h3>
                <dl>
                  {itens.map(([nome, texto]) => (
                    <div key={nome} className="border-b border-risco py-3">
                      <dt className="font-bold">{nome}</dt>
                      <dd className="pt-0.5 text-sm leading-relaxed text-cinza">{texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {linhas.length > 0 && (
          <section id="luvas" data-parte="luvas" aria-labelledby="titulo-luvas" className={`flex flex-col gap-8 ${PARTE}`}>
            <TituloDaParte id="titulo-luvas" titulo="Coleções" frase="Escolha uma linha para ver a ficha técnica, os tamanhos e as cores." />
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {linhas.map(({ id, nome, capa, palma, produtos: cores }) => (
                <li key={id}>
                  <a href={`#${id}`} className="group flex h-full flex-col border border-risco bg-cal hover:border-tinta">
                    <FotoDoCatalogo produto={capa} sizes="(min-width: 64rem) 18vw, (min-width: 40rem) 31vw, 46vw" className="aspect-square" />
                    <span className="flex flex-1 flex-col gap-2 border-t-4 border-limao p-3 sm:p-4">
                      <span className="titulo text-xl">{nome}</span>
                      <span className="text-sm text-cinza">
                        {palma && `${palma}, `}
                        {cores.length === 1 ? "1 opção" : `${cores.length} opções`}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {linhas.length > 0 && (
          <div data-parte="luvas" className="flex flex-col gap-14 sm:gap-20">
            {linhas.map((linha, i) => (
              <LinhaDoCatalogo key={linha.id} linha={linha} numero={i + 1} total={linhas.length} />
            ))}
          </div>
        )}

        {roupas.length > 0 && (
          <section id="roupas" data-parte="roupas" aria-labelledby="titulo-roupas" className={`flex flex-col gap-10 ${PARTE}`}>
            <TituloDaParte id="titulo-roupas" titulo="Roupas" frase="As medidas são da peça, aberta sobre a mesa." />
            {roupas.map(({ id, nome, composicao, medidas, produtos: pecas }) => (
              <section key={id} id={id} aria-labelledby={`titulo-${id}`} className="scroll-mt-20">
                <h3 id={`titulo-${id}`} className="titulo marcador flex items-center gap-2.5 pb-4 text-2xl">
                  {nome}
                </h3>
                <Grade>
                  {pecas.map((p) => (
                    <CartaoDoCatalogo key={p.slug} produto={p} />
                  ))}
                </Grade>
                {composicao && <p className="pt-6">{composicao}</p>}
                {medidas.length > 0 && (
                  <div className="grid gap-x-10 gap-y-8 pt-6 lg:grid-cols-2">
                    {medidas.map((m) => (
                      <TabelaDeTamanho key={m.titulo} {...m} />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </section>
        )}

        {acessorios.length > 0 && (
          <section id="acessorios" data-parte="roupas" aria-labelledby="titulo-acessorios" className={`flex flex-col gap-8 ${PARTE}`}>
            <TituloDaParte id="titulo-acessorios" titulo="Acessórios" frase="Meias, meiões, bolsas e tudo o que vai na mala." />
            <Treino modelos={new Set(acessorios.map((p) => p.modelo))} />
            <Grade>
              {acessorios.map((p) => (
                <CartaoDoCatalogo key={p.slug} produto={p} />
              ))}
            </Grade>
          </section>
        )}

        {bolas.length > 0 && (
          <section id="bolas" data-parte="bolas" aria-labelledby="titulo-bolas" className={`flex flex-col gap-8 ${PARTE}`}>
            <TituloDaParte id="titulo-bolas" titulo="Bolas" frase="Para jogo, treino e society." />
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {bolas.map((p) => (
                <li key={p.slug}>
                  <Link href={`/produtos/${p.slug}`} className="group flex h-full flex-col border border-risco bg-cal hover:border-tinta">
                    <FotoDoCatalogo produto={p} sizes="(min-width: 80rem) 31vw, (min-width: 40rem) 46vw, 92vw" className="aspect-square [&_img]:object-cover!" />
                    <div className="flex flex-col gap-4 border-t-4 border-limao p-4 sm:p-6">
                      <h3 className="titulo text-2xl group-hover:underline">{p.nome}</h3>
                      {TEXTO_DAS_BOLAS[p.nome] && <p>{TEXTO_DAS_BOLAS[p.nome]}</p>}
                      {FICHA_DAS_BOLAS[p.nome] && <FichaTecnica itens={FICHA_DAS_BOLAS[p.nome]} />}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ContatoDaN1 />
      </div>

      <NavegacaoDoCatalogo partes={partes.filter((p) => p.tem).map(({ id, nome, icone }) => ({ id, nome, icone }))} />
    </>
  );
}
