import type { Metadata } from "next";
import Link from "next/link";
import { AreaDoCatalogo } from "@/componentes/area-do-catalogo";
import { CartaoProduto } from "@/componentes/cartao-produto";
import { Icone } from "@/componentes/icone";
import { Ordenar } from "@/componentes/ordenar";
import { Topo } from "@/componentes/topo";
import { api } from "@/lib/api";
import { enderecoDaCategoria } from "@/lib/navegacao";
import { CATEGORIAS, CORES, CORTES, LINHAS, ORDENS } from "@/lib/rotulos";
import type { Categoria, Filtros, Linha, Modelo, Pagina, ProdutoResumo } from "@/lib/tipos";

const CHAVES = ["busca", "categoria", "modelo", "linha", "corte", "cor", "tamanho", "marca", "ordem", "pagina"] as const;
type Chave = (typeof CHAVES)[number];
type Selecao = Partial<Record<Chave, string>>;

const ABERTURAS: Record<Categoria, { titulo: string; frase: string }> = {
  LUVAS: { titulo: "Luvas de goleiro", frase: "Todas as luvas da loja em um lugar só. Filtre por tamanho, corte e cor até achar a sua." },
  ROUPAS: { titulo: "Roupas de goleiro", frase: "Térmicas, calças, camisas e agasalhos, do treino ao dia do jogo." },
  ACESSORIOS: { titulo: "Acessórios", frase: "O que falta na mala: bolas, meiões, meias antiderrapantes e mais." },
};

const FRASES: Record<Linha, string> = {
  PROFISSIONAL: "Luvas para o dia do jogo. Escolha o corte que você já conhece ou filtre pelo seu tamanho.",
  INICIANTE: "Luvas para quem está pegando gosto pelo gol, com preço para começar.",
  INFANTIL: "Luvas para a molecada que está começando no gol, do tamanho 4 ao 7.",
};

function abertura({ busca, categoria, modelo, linha }: Selecao) {
  if (busca) return { titulo: `“${busca}”`, frase: "O que encontramos na sua busca." };
  if (modelo) return { titulo: modelo, frase: undefined };
  if (linha) return { titulo: `Linha ${LINHAS[linha as Linha].toLowerCase()}`, frase: FRASES[linha as Linha] };
  if (categoria) return ABERTURAS[categoria as Categoria];
  return { titulo: "Todos os produtos", frase: "Luvas, roupas e acessórios: a loja inteira em um lugar só." };
}

/** Lê a URL e descarta o que não faz sentido, para um link estranho não virar página de erro. */
function lerSelecao(params: Record<string, string | string[] | undefined>): Selecao {
  const selecao: Selecao = {};
  for (const chave of CHAVES) {
    const valor = params[chave];
    const primeiro = Array.isArray(valor) ? valor[0] : valor;
    if (primeiro) selecao[chave] = primeiro;
  }
  if (selecao.categoria && !Object.hasOwn(CATEGORIAS, selecao.categoria)) delete selecao.categoria;
  if (selecao.linha && !Object.hasOwn(LINHAS, selecao.linha)) delete selecao.linha;
  if (selecao.corte && !Object.hasOwn(CORTES, selecao.corte)) delete selecao.corte;
  if (selecao.cor && !Object.hasOwn(CORES, selecao.cor)) delete selecao.cor;
  if (selecao.ordem && !Object.hasOwn(ORDENS, selecao.ordem)) delete selecao.ordem;
  if (selecao.pagina && !/^[1-9]\d{0,3}$/.test(selecao.pagina)) delete selecao.pagina;
  return selecao;
}

function endereco(selecao: Selecao) {
  const texto = new URLSearchParams(Object.entries(selecao).filter(([, valor]) => valor)).toString();
  return texto ? `/produtos?${texto}` : "/produtos";
}

export async function generateMetadata({ searchParams }: PageProps<"/produtos">): Promise<Metadata> {
  return { title: abertura(lerSelecao(await searchParams)).titulo };
}

export default async function Catalogo({ searchParams }: PageProps<"/produtos">) {
  const selecao = lerSelecao(await searchParams);
  const modelos = await api<Modelo[]>("/api/modelos", { guardar: true });
  // Um link só com modelo, linha ou corte já diz de que categoria se trata.
  const categoria = (selecao.categoria ??
    modelos.find((m) => m.modelo === selecao.modelo)?.categoria ??
    (selecao.linha || selecao.corte ? "LUVAS" : undefined)) as Categoria | undefined;
  const [resultado, filtros] = await Promise.all([
    api<Pagina<ProdutoResumo>>(`/api/produtos?${new URLSearchParams({ ...selecao, porPagina: "24" })}`, { guardar: true }),
    api<Filtros>(`/api/filtros${categoria ? `?categoria=${categoria}` : ""}`, { guardar: true }),
  ]);

  const { titulo, frase } = abertura(selecao);
  const trilha = [
    ...(titulo === abertura({}).titulo ? [] : [{ nome: "Todos os produtos", href: "/produtos" }]),
    ...(categoria && titulo !== ABERTURAS[categoria].titulo ? [{ nome: CATEGORIAS[categoria], href: enderecoDaCategoria(categoria) }] : []),
  ];
  const ativos = CHAVES.filter((chave) => chave !== "ordem" && chave !== "pagina" && selecao[chave]).length;

  return (
    <>
      <Topo titulo={titulo} frase={frase} trilha={trilha}>
        <p className="etiqueta flex items-center gap-2 bg-limao px-3.5 py-2 text-xs tracking-[0.1em] text-tinta">
          <span className="titulo text-lg">{resultado.total}</span>
          {resultado.total === 1 ? "produto disponível" : "produtos disponíveis"}
        </p>
      </Topo>

      <AreaDoCatalogo
        total={resultado.total}
        ativos={ativos}
        ordenar={<Ordenar atual={selecao.ordem ?? "novidades"} />}
        filtros={<PainelFiltros selecao={selecao} categoria={categoria} modelos={modelos} filtros={filtros} ativos={ativos} />}
      >
        {resultado.itens.length > 0 ? (
          resultado.itens.map((p) => (
            <li key={p.slug}>
              <CartaoProduto produto={p} sizes="(min-width: 1024px) 25vw, 50vw" />
            </li>
          ))
        ) : (
          <li className="col-span-full flex flex-col items-center gap-5 py-16 text-center">
            <p className="largo text-2xl leading-tight sm:text-3xl">
              Nenhum produto <span className="bg-tinta px-2 text-limao">por aqui</span>
            </p>
            <p className="text-cinza">Tire um filtro ou veja a loja inteira.</p>
            <Link href="/produtos" className="botao">
              Ver todos os produtos
            </Link>
          </li>
        )}
      </AreaDoCatalogo>

      {resultado.totalPaginas > 1 && (
        <nav aria-label="Páginas" className="largura flex flex-wrap justify-center gap-2 pt-16">
          {Array.from({ length: resultado.totalPaginas }, (_, i) => String(i + 1)).map((n) => (
            <Link
              key={n}
              href={endereco({ ...selecao, pagina: n })}
              aria-current={Number(n) === resultado.pagina ? "page" : undefined}
              className="grid size-11 place-items-center border border-tinta font-bold tabular-nums hover:bg-limao aria-[current]:bg-tinta aria-[current]:text-limao"
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

type PainelProps = { selecao: Selecao; categoria?: Categoria; modelos: Modelo[]; filtros: Filtros; ativos: number };

function PainelFiltros({ selecao, categoria, modelos, filtros, ativos }: PainelProps) {
  const luvas = categoria === "LUVAS";
  return (
    <div className="flex flex-col">
      {ativos > 0 && (
        <Link href="/produtos" className="botao mb-5 min-h-10 text-xs">
          Limpar filtros
        </Link>
      )}
      <Grupo
        titulo="Categoria"
        chave="categoria"
        selecao={{ busca: selecao.busca, ordem: selecao.ordem, ...(categoria && { categoria }) }}
        opcoes={Object.entries(CATEGORIAS).map(([valor, nome]) => ({ valor, nome }))}
      />
      {luvas && <Grupo titulo="Linha" chave="linha" selecao={selecao} opcoes={Object.entries(LINHAS).map(([valor, nome]) => ({ valor, nome }))} />}
      <Grupo
        titulo="Cor"
        chave="cor"
        selecao={selecao}
        opcoes={filtros.cores.map((cor) => ({ valor: cor, nome: CORES[cor].nome, amostra: CORES[cor].amostra }))}
      />
      {categoria && (
        <Grupo titulo="Tamanho" chave="tamanho" selecao={selecao} opcoes={filtros.tamanhos.map((t) => ({ valor: t, nome: t }))} numeros />
      )}
      {luvas && <Grupo titulo="Corte" chave="corte" selecao={selecao} opcoes={Object.entries(CORTES).map(([valor, nome]) => ({ valor, nome }))} />}
      {categoria && (
        <Grupo
          titulo="Modelo"
          chave="modelo"
          selecao={{ ...selecao, categoria }}
          opcoes={modelos.filter((m) => m.categoria === categoria).map(({ modelo }) => ({ valor: modelo, nome: modelo }))}
        />
      )}
      {(filtros.marcas.length > 1 || selecao.marca) && (
        <Grupo titulo="Marca" chave="marca" selecao={selecao} opcoes={filtros.marcas.map((m) => ({ valor: m, nome: m }))} />
      )}
    </div>
  );
}

type GrupoProps = {
  titulo: string;
  chave: Chave;
  opcoes: { valor: string; nome: string; amostra?: string }[];
  selecao: Selecao;
  numeros?: boolean;
};

function Grupo({ titulo, chave, opcoes, selecao, numeros }: GrupoProps) {
  if (opcoes.length === 0) return null;
  return (
    <details open className="group border-b border-risco pt-5 pb-5 first:pt-0 last:border-0">
      <summary className="titulo marcador flex list-none items-center gap-2.5 pb-4 text-base [&::-webkit-details-marker]:hidden">
        {titulo}
        <Icone nome="baixo" className="ml-auto size-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className={`grid gap-2 ${numeros ? "grid-cols-4" : "grid-cols-2"}`}>
        {opcoes.map(({ valor, nome, amostra }) => {
          const ativo = selecao[chave] === valor;
          const resto = { ...selecao };
          delete resto.pagina;
          delete resto[chave];
          return (
            <li key={valor}>
              <Link
                href={endereco(ativo ? resto : { ...resto, [chave]: valor })}
                scroll={false}
                aria-current={ativo ? "true" : undefined}
                className="flex min-h-9.5 items-center justify-center gap-1.5 border border-tinta px-1.5 text-center text-[0.6875rem] leading-tight font-bold tracking-wide uppercase tabular-nums hover:bg-neblina aria-[current]:bg-tinta aria-[current]:text-limao"
              >
                {amostra && <span aria-hidden="true" className="size-3 shrink-0 rounded-full border border-tinta/25" style={{ background: amostra }} />}
                {nome}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
