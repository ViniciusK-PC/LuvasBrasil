import type { NomeDeIcone } from "@/componentes/icone";
import { CATEGORIAS } from "./rotulos";
import type { Categoria } from "./tipos";

export const enderecoDaCategoria = (categoria: Categoria) => `/produtos?categoria=${categoria}`;
export const enderecoDoModelo = (modelo: string) => `/produtos?${new URLSearchParams({ modelo })}`;

const ICONES: Record<Categoria, NomeDeIcone> = { LUVAS: "mao", ROUPAS: "camisa", ACESSORIOS: "caixa" };

/** As colunas do painel que abre em "Produtos". */
export const CATEGORIAS_DO_MENU = (Object.keys(CATEGORIAS) as Categoria[]).map((categoria) => ({
  categoria,
  nome: CATEGORIAS[categoria],
  href: enderecoDaCategoria(categoria),
  icone: ICONES[categoria],
}));

/** Menu principal. */
export const MENU: { nome: string; href: string; icone: NomeDeIcone }[] = [
  { nome: "Início", href: "/", icone: "casa" },
  { nome: "Produtos", href: "/produtos", icone: "grade2" },
  { nome: "Catálogo", href: "/catalogo", icone: "livro" },
  ...CATEGORIAS_DO_MENU,
  { nome: "Favoritos", href: "/favoritos", icone: "coracao" },
  { nome: "Rastreio", href: "/rastreio", icone: "caminhao" },
];
