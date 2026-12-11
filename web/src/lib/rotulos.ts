import type { Categoria, Cor, Corte, Linha, StatusPedido, Tipo } from "./tipos";

export const CATEGORIAS: Record<Categoria, string> = {
  LUVAS: "Luvas",
  ROUPAS: "Roupas",
  ACESSORIOS: "Acessórios",
};

/** Os tipos de produto do painel, na ordem em que aparecem, e a categoria da loja onde cada um entra. */
export const TIPOS: Record<Tipo, { nome: string; categoria: Categoria }> = {
  LUVA: { nome: "Luvas", categoria: "LUVAS" },
  CAMISA: { nome: "Camisas", categoria: "ROUPAS" },
  CAMISETA: { nome: "Camisetas", categoria: "ROUPAS" },
  CALCA: { nome: "Calças", categoria: "ROUPAS" },
  SHORT: { nome: "Shorts", categoria: "ROUPAS" },
  CASACO: { nome: "Casacos e corta-ventos", categoria: "ROUPAS" },
  OUTRA_ROUPA: { nome: "Outras roupas", categoria: "ROUPAS" },
  BOLA: { nome: "Bolas", categoria: "ACESSORIOS" },
  BOLSA: { nome: "Bolsas e malas", categoria: "ACESSORIOS" },
  MEIA: { nome: "Meias e meiões", categoria: "ACESSORIOS" },
  OUTRO_ACESSORIO: { nome: "Outros acessórios", categoria: "ACESSORIOS" },
};

export function tiposDe(categoria: Categoria) {
  return (Object.keys(TIPOS) as Tipo[]).filter((tipo) => TIPOS[tipo].categoria === categoria);
}

export function ehTipo(valor: unknown): valor is Tipo {
  return typeof valor === "string" && Object.hasOwn(TIPOS, valor);
}

export const LINHAS: Record<Linha, string> = {
  PROFISSIONAL: "Profissional",
  INICIANTE: "Iniciante",
  INFANTIL: "Infantil",
};

export const CORTES: Record<Corte, string> = {
  ROLL: "Roll finger",
  FLAT: "Flat",
  NEGATIVO: "Negativo",
  HIBRIDO: "Híbrido",
};

export const FRASES_DO_CORTE: Record<Corte, string> = {
  ROLL: "Látex enrolado no dedo",
  FLAT: "Palma reta, costura por fora",
  NEGATIVO: "Costura por dentro",
  HIBRIDO: "Dois cortes na mesma luva",
};

export const CORES: Record<Cor, { nome: string; amostra: string }> = {
  PRETO: { nome: "Preto", amostra: "#111111" },
  BRANCO: { nome: "Branco", amostra: "#ffffff" },
  CINZA: { nome: "Cinza", amostra: "#9a9a9a" },
  AZUL: { nome: "Azul", amostra: "#1668e0" },
  VERDE: { nome: "Verde", amostra: "#1fa463" },
  NEON: { nome: "Neon", amostra: "#c8f000" },
  AMARELO: { nome: "Amarelo", amostra: "#ffd02b" },
  LARANJA: { nome: "Laranja", amostra: "#ff7a1a" },
  VERMELHO: { nome: "Vermelho", amostra: "#e3331f" },
  ROSA: { nome: "Rosa", amostra: "#f58ac0" },
  ROXO: { nome: "Roxo", amostra: "#6a2fc4" },
};

const LUVAS: Record<Linha, string> = {
  PROFISSIONAL: "Luva de goleiro profissional",
  INICIANTE: "Luva de goleiro para iniciante",
  INFANTIL: "Luva de goleiro infantil",
};

/** Como o produto é chamado em cima do nome, nos cartões. */
export function tipoDoProduto({ categoria, linha }: { categoria: Categoria; linha: Linha | null }) {
  if (categoria === "ROUPAS") return "Roupa de goleiro";
  if (categoria === "ACESSORIOS") return "Acessório de goleiro";
  return linha ? LUVAS[linha] : "Luva de goleiro";
}

export const STATUS: Record<StatusPedido, string> = {
  AGUARDANDO_PAGAMENTO: "Aguardando pagamento",
  PAGO: "Pago",
  ENVIADO: "Enviado",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
};

export const ORDENS = {
  novidades: "Novidades",
  "menor-preco": "Menor preço",
  "maior-preco": "Maior preço",
} as const;

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];
