/** Tudo o que identifica a loja. Troque aqui e muda no site inteiro. */
export const LOJA = {
  nome: "Luvas Brasil Rio Grande do Sul",
  /** Nome curto, para a aba do navegador e os avisos. */
  apelido: "Luvas Brasil",
  descricao: "Luvas, roupas e acessórios para goleiro.",
  /** Frase da faixa verde-limão do rodapé. */
  grito: "Nada passa",
};

/**
 * Condições de pagamento que aparecem nos preços. Valores de exemplo: confirme antes de abrir a loja.
 * Zero esconde aquela condição no site inteiro.
 */
export const CONDICOES = {
  descontoPix: 5,
  parcelas: 12,
};

/** Barra preta do topo: as frases se revezam. */
export const AVISOS = [
  ...(CONDICOES.parcelas > 1 ? [`Até ${CONDICOES.parcelas}x sem juros no cartão`] : []),
  ...(CONDICOES.descontoPix > 0 ? [`${CONDICOES.descontoPix}% de desconto no Pix`] : []),
  "Luvas, roupas e acessórios para goleiro",
];

/** Barra verde-limão com contagem regressiva. Some sozinha quando a data passa; `null` desliga. */
export const CAMPANHA: Campanha | null = {
  titulo: "Natal do goleiro",
  frase: "Presente para quem joga com as mãos",
  rotulo: "Natal em",
  fim: "2026-12-25T00:00:00-03:00",
  botao: "Escolher presente",
  href: "/produtos",
};

export type Campanha = { titulo: string; frase: string; rotulo: string; fim: string; botao: string; href: string };

/** Só aparece no site o que estiver preenchido. WhatsApp com DDD e só números; Instagram sem o @. */
export const CONTATO = {
  whatsapp: "",
  email: "",
  instagram: "",
};
