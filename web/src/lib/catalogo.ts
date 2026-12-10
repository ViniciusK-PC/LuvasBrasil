import { CORTES } from "./rotulos";
import type { Corte, ProdutoResumo } from "./tipos";

/**
 * Textos da página Catálogo. As fotos, as cores e os tamanhos vêm dos produtos cadastrados;
 * aqui fica só o que não está no cadastro: ficha técnica, medidas e o guia da luva.
 */

export type Ficha = [rotulo: string, valor: string][];
export type Medidas = { titulo: string; colunas: string[]; linhas: string[][] };

type LinhaDeLuva = {
  id: string;
  nome: string;
  /** Nomes em "Modelo", no cadastro dos produtos. */
  modelos: string[];
  /** Produto que aparece na capa da linha: o fim do endereço da página dele. */
  capa: string;
  /** Nome curto do látex, para o índice. */
  palma: string;
  frase: string;
  /** Quem joga com esta linha, segundo o catálogo da N1. */
  goleiros: string[];
  ficha: Ficha;
  /** Tamanho, comprimento e largura. */
  medidas: string[][];
};

export const LINHAS_DE_LUVA: LinhaDeLuva[] = [
  {
    id: "cronos",
    nome: "Cronos",
    modelos: ["Cronos"],
    capa: "cronos-orange",
    palma: "SSG",
    frase: "Látex que dura e punho firme, para treinar e jogar.",
    goleiros: ["M. Lomba (Palmeiras)", "Raul (Botafogo)", "Léo Aragão (Cruzeiro)"],
    ficha: [
      ["Palma", "Látex SSG de 3 mm com 3,5 mm de espuma"],
      ["Dorso", "Látex sintético de 3 mm com 4 mm de espuma"],
      ["Tecido", "Confort+"],
      ["Punho", "Elástico"],
      ["Fechamento", "Cinta de látex presa em dois pontos"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Não tem"],
      ["Área de soco", "Não tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos"],
    ],
    medidas: [
      ["8", "19,5", "12"],
      ["9", "20,5", "12,5"],
      ["10", "21", "13"],
      ["11", "22,5", "13,5"],
    ],
  },
  {
    id: "scorpius",
    nome: "Scorpius 2.0",
    modelos: ["Scorpius 2.0", "Scorpius 2.0 New Collection"],
    capa: "scorpius-2-0-viper",
    palma: "SSG Pro",
    frase: "Neoprene em peça única no dorso e látex alemão na palma.",
    goleiros: ["Fábio (Fluminense)", "Hugo Souza (Corinthians)", "Gabriel Grando (Grêmio)"],
    ficha: [
      ["Palma", "Látex alemão SSG Pro de 3,5 mm"],
      ["Dorso", "Neoprene em peça única com gel injetado"],
      ["Tecido", "Neoprene"],
      ["Punho", "Tubular com elástico"],
      ["Fechamento", "Cinta elástica de duas voltas"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Tem"],
      ["Área de soco", "Tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos"],
    ],
    medidas: [
      ["8", "19", "10,5"],
      ["9", "20", "10,5"],
      ["10", "21", "11"],
      ["11", "21,5", "11,5"],
    ],
  },
  {
    id: "sirius",
    nome: "Sirius 2.0",
    modelos: ["Sirius 2.0"],
    capa: "sirius-2-0-blue",
    palma: "SSG Pro",
    frase: "Três jeitos de fechar o punho na mesma luva.",
    goleiros: ["G. Batista (Botafogo)", "Jorge Soto (América de Cali)", "Diego Arroyo (Real Madrid)"],
    ficha: [
      ["Palma", "Látex alemão SSG Pro de 3,5 mm, 100% natural"],
      ["Dorso", "Airflex Pro em peça única, com painéis de látex 3D e punch zone"],
      ["Tecido", "Mesh com 8 mm de espuma"],
      ["Punho", "Tubular com elástico"],
      ["Fechamento", "Livre, com cinta de duas voltas ou sem cinta"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Tem"],
      ["Área de soco", "Tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos"],
    ],
    medidas: [
      ["8", "19,5", "10"],
      ["9", "20,5", "11"],
      ["10", "21,5", "11,5"],
      ["11", "22,5", "12"],
    ],
  },
  {
    id: "zeus",
    nome: "Zeus 2.0",
    modelos: ["Zeus 2.0"],
    capa: "zeus-2-0-ember",
    palma: "UGT+ II",
    frase: "Palma de 4 mm e dorso leve, que deixa a mão respirar.",
    goleiros: ["Léo Jardim (Vasco)"],
    ficha: [
      ["Palma", "Látex UGT+ II de 4 mm com 3 mm de espuma"],
      ["Dorso", "Airflex Pro, elástico e respirável"],
      ["Tecido", "Airflex Pro"],
      ["Punho", "Tubular com elástico"],
      ["Fechamento", "Cinta de látex em duas peças, com velcro"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Tem"],
      ["Área de soco", "Tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos"],
    ],
    medidas: [],
  },
  {
    id: "hera",
    nome: "Hera 2.0",
    modelos: ["Hera 2.0"],
    capa: "hera-2-0-boreal",
    palma: "UGT+ II",
    frase: "Dorso sem costura e punho com compressão.",
    goleiros: [],
    ficha: [
      ["Palma", "Látex alemão UGT+ II de 4 mm com 3 mm de espuma, 100% natural"],
      ["Dorso", "Airflex Pro em peça única, sem costuras"],
      ["Tecido", "Airflex Pro, leve e respirável"],
      ["Punho", "Tubular em peça única, com zona de compressão e V-notch"],
      ["Fechamento", "Sem cinta ou com cinta elástica de duas voltas"],
      ["Proteções", "Não tem"],
      ["Gel interno", "Gel Fit na palma"],
      ["Área de soco", "Borracha em relevo com gel injetado em 3D"],
      ["Personalização", "Nome na cinta"],
      ["Campo", "Todos"],
    ],
    medidas: [
      ["8", "19,5", "10"],
      ["9", "20,5", "11"],
      ["10", "21,5", "11,5"],
      ["11", "22,5", "12"],
    ],
  },
  {
    id: "horus",
    nome: "Horus 2.0",
    modelos: ["Horus 2.0"],
    capa: "horus-2-0-samba",
    palma: "Contact Grip",
    frase: "Palma de 4 mm que segura também no molhado.",
    goleiros: ["John Victor (Nottingham Forest)", "Unai Marrero (Real Sociedad)", "Caíque França (Sport)"],
    ficha: [
      ["Palma", "Látex alemão Contact Grip de 4 mm com 4 mm de espuma"],
      ["Dorso", "Látex natural de 4 mm com 8 mm de espuma"],
      ["Tecido", "Windstopper"],
      ["Punho", "Elástico de 9 cm"],
      ["Fechamento", "Cinta elástica de duas voltas"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Tem"],
      ["Área de soco", "Tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos, com aderência no molhado"],
    ],
    medidas: [
      ["8", "19,5", "10,5"],
      ["9", "21", "11"],
      ["10", "21,5", "11"],
      ["11", "22", "11,5"],
    ],
  },
  {
    id: "ares",
    nome: "Ares 2.0",
    modelos: ["Ares 2.0"],
    capa: "ares-2-0-neon",
    palma: "UGT+",
    frase: "Duas cintas no punho e aderência no seco e no molhado.",
    goleiros: ["Lucas Perri (Leeds)", "André Moreira (Benfica)", "Matheus Albino (CRB)"],
    ficha: [
      ["Palma", "Látex alemão UGT+ de 4 mm"],
      ["Dorso", "Breathprene em peça única, com gel de silicone e látex natural"],
      ["Tecido", "Breathprene"],
      ["Punho", "Tubular com elástico"],
      ["Fechamento", "Duas cintas que ajustam o punho inteiro"],
      ["Proteções", "Fixas"],
      ["Gel interno", "Tem"],
      ["Área de soco", "Tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos, com aderência no molhado"],
    ],
    medidas: [
      ["8", "19,5", "10,5"],
      ["9", "21", "11"],
      ["10", "21,5", "11,5"],
      ["11", "22", "12"],
    ],
  },
  {
    id: "kids",
    nome: "Kids 2.0",
    modelos: ["Kids 2.0"],
    capa: "kids-2-0-purple",
    palma: "SSG",
    frase: "Luva de verdade, no tamanho da mão da criança.",
    goleiros: [],
    ficha: [
      ["Palma", "Látex SSG de 3 mm com 3 mm de espuma"],
      ["Dorso", "Látex sintético de 3 mm com 4 mm de espuma"],
      ["Tecido", "Mesh"],
      ["Punho", "Elástico de 9 cm"],
      ["Fechamento", "Cinta de látex presa em dois pontos"],
      ["Gel interno", "Não tem"],
      ["Área de soco", "Não tem"],
      ["Personalização", "Sim"],
      ["Campo", "Todos"],
    ],
    medidas: [
      ["4", "16,5", "10"],
      ["5", "17,5", "10,5"],
      ["6", "18,5", "11"],
      ["7", "19", "11"],
    ],
  },
  {
    id: "starter",
    nome: "Starter",
    modelos: ["Starter"],
    capa: "starter-blue",
    palma: "Dura Tech",
    frase: "Para começar. Aguenta sintético e campo áspero.",
    goleiros: [],
    ficha: [
      ["Palma", "Dura Tech de 2,5 mm"],
      ["Dorso", "Látex sintético"],
      ["Tecido", "Air mesh"],
      ["Punho", "Elástico de 9 cm"],
      ["Fechamento", "Cinta elástica de uma volta"],
      ["Gel interno", "Não tem"],
      ["Área de soco", "Não tem"],
      ["Personalização", "Sim"],
      ["Campo", "Melhor em sintético e campo áspero"],
    ],
    medidas: [
      ["8", "20", "11"],
      ["9", "21", "11,5"],
      ["10", "22", "12"],
      ["11", "23", "12,5"],
    ],
  },
  {
    id: "nacoes",
    nome: "Luva das Nações",
    modelos: ["Scorpius 2.0 Copa", "Zeus 2.0 Copa"],
    capa: "zeus-2-0-copa-brasil-verde",
    palma: "Edição limitada",
    frase: "A Scorpius 2.0 e a Zeus 2.0 nas cores das seleções.",
    goleiros: [],
    ficha: [
      ["Modelos", "Scorpius 2.0 e Zeus 2.0"],
      ["Edição", "Limitada"],
    ],
    medidas: [],
  },
];

export type LinhaMontada = Omit<LinhaDeLuva, "capa"> & { capa: ProdutoResumo; produtos: ProdutoResumo[] };

/** Junta cada linha com as suas luvas. Modelo novo, que ainda não está na lista acima, entra no fim. */
export function montarLinhas(luvas: ProdutoResumo[]): LinhaMontada[] {
  const conhecidos = new Set(LINHAS_DE_LUVA.flatMap((l) => l.modelos));
  const nomes = luvas.map((p) => p.modelo ?? p.nome).filter((m) => !conhecidos.has(m));
  const novas = [...new Set(nomes)].map((nome) => ({
    id: apelidoDe(nome),
    nome,
    modelos: [nome],
    capa: "",
    palma: "",
    frase: "",
    goleiros: [],
    ficha: [],
    medidas: [],
  }));
  return [...LINHAS_DE_LUVA, ...novas]
    .map((l) => ({ ...l, produtos: luvas.filter((p) => l.modelos.includes(p.modelo ?? p.nome)) }))
    .filter((l) => l.produtos.length > 0)
    .map((l) => ({ ...l, capa: l.produtos.find((p) => p.slug === l.capa) ?? l.produtos[0] }));
}

/** A ficha da linha, com o corte e os tamanhos tirados das próprias luvas. */
export function fichaCompleta({ ficha, produtos }: LinhaMontada): Ficha {
  const [primeira, ...resto] = ficha;
  const cortes = [...new Set(produtos.map((p) => p.corte).filter((c): c is Corte => c !== null))];
  const tamanhos = [...new Set(produtos.flatMap((p) => p.tamanhos.map((t) => t.tamanho)))].sort((a, b) => Number(a) - Number(b));
  return [
    ...(primeira ? [primeira] : []),
    ...(cortes.length > 0 ? [["Corte", cortes.map((c) => CORTES[c]).join(", ")] as Ficha[number]] : []),
    ...resto,
    ...(tamanhos.length > 0 ? [["Tamanhos", tamanhos.join(", ")] as Ficha[number]] : []),
  ];
}

type GrupoDeRoupa = { id: string; nome: string; modelos: string[]; composicao?: string; medidas: Medidas[] };

const CAMISA = ["Comprimento", "Tórax", "Manga", "Quadril", "Cintura"];
const CAMISA_ADULTO = [
  ["P", "64", "50", "62", "50", "50"],
  ["M", "66", "54", "62", "54", "54"],
  ["G", "68", "56", "64", "56", "56"],
  ["GG", "69", "58", "68", "58", "58"],
];

const GRUPOS_DE_ROUPA: GrupoDeRoupa[] = [
  {
    id: "camisas",
    nome: "Camisas de goleiro",
    modelos: ["Camisa de Goleiro", "Camisa Gola Alta", "Camisa DryPulse", "Camisa Lisa Manga Longa", "Camisa Lisa Manga Curta"],
    composicao: "Camisa de goleiro: 100% poliéster, corte padrão.",
    medidas: [
      { titulo: "Camisa de goleiro, adulto", colunas: CAMISA, linhas: CAMISA_ADULTO },
      {
        titulo: "Camisa de goleiro, infantil",
        colunas: ["Comprimento", "Tórax", "Manga", "Ombro", "Punho"],
        linhas: [
          ["10", "60", "39", "56,5", "9", "8"],
          ["12", "62", "41", "57,5", "10", "8,5"],
          ["14", "68", "49", "64", "12", "9"],
        ],
      },
    ],
  },
  {
    id: "termicas",
    nome: "Térmicas",
    modelos: ["Camisa Térmica", "Camisa Térmica Protek", "Calça Térmica", "Calça Térmica Protek", "Short Térmico", "Short Térmico Protek"],
    composicao: "Camisa e calça térmicas: 100% poliéster, corte padrão. As cores azul e amarela são 100% Lycra.",
    medidas: [
      { titulo: "Camisa térmica, adulto", colunas: CAMISA, linhas: CAMISA_ADULTO },
      {
        titulo: "Camisa térmica, infantil",
        colunas: CAMISA,
        linhas: [
          ["10", "52", "33", "50", "33", "33"],
          ["12", "56", "39", "54", "39", "39"],
          ["14", "57", "40", "56", "40", "40"],
        ],
      },
      {
        titulo: "Calça térmica, adulto",
        colunas: ["Comprimento", "Quadril", "Cintura"],
        linhas: [
          ["P", "98", "37", "31"],
          ["M", "101", "40", "33"],
          ["G", "103", "43", "35"],
          ["GG", "106", "46", "37"],
        ],
      },
      {
        titulo: "Calça térmica, infantil",
        colunas: ["Comprimento", "Quadril", "Cintura"],
        linhas: [
          ["10", "83", "32", "26"],
          ["12", "94", "39", "30"],
          ["14", "96", "40", "32"],
        ],
      },
    ],
  },
  {
    id: "calcas",
    nome: "Calças e shorts",
    modelos: ["Calça de Goleiro Acolchoada", "Calça DryPulse", "Calça Performance", "Short de Treino"],
    composicao: "Calça acolchoada: 100% poliéster, corte padrão.",
    medidas: [
      {
        titulo: "Calça acolchoada, adulto",
        colunas: ["Comprimento", "Quadril", "Cintura"],
        linhas: [
          ["P", "101", "48", "29"],
          ["M", "103", "50", "30"],
          ["G", "105", "52", "31"],
          ["GG", "108", "54", "32"],
        ],
      },
    ],
  },
  {
    id: "agasalhos",
    nome: "Agasalhos",
    modelos: ["Corta-vento Sem Capuz", "Corta-vento Com Capuz", "Casaco de Moletom", "Calça de Moletom"],
    medidas: [],
  },
  {
    id: "camisetas",
    nome: "Camisetas",
    modelos: ["Camiseta Fábio", "Camiseta Fórmula", "Camiseta Hugo", "Camiseta Timeline", "Camiseta Project", "Camiseta Spikes"],
    medidas: [],
  },
];

/** Separa as roupas por tipo. O que não estiver em nenhum tipo entra em "Outras roupas". */
export function montarRoupas(roupas: ProdutoResumo[]): (GrupoDeRoupa & { produtos: ProdutoResumo[] })[] {
  const conhecidos = new Set(GRUPOS_DE_ROUPA.flatMap((g) => g.modelos));
  const grupos = GRUPOS_DE_ROUPA.map((g) => ({ ...g, produtos: roupas.filter((p) => g.modelos.includes(p.modelo ?? "")) }));
  const outras = roupas.filter((p) => !conhecidos.has(p.modelo ?? ""));
  return [...grupos, { id: "outras-roupas", nome: "Outras roupas", modelos: [], medidas: [], produtos: outras }].filter(
    (g) => g.produtos.length > 0,
  );
}

/** Nome do modelo das bolas no cadastro: elas têm uma parte só delas no catálogo. */
export const MODELO_DAS_BOLAS = "Bola";

/** Pelo nome do produto. */
export const TEXTO_DAS_BOLAS: Record<string, string> = {
  "Bola Katana Origin": "Bola de jogo, padrão FIFA Quality. Os gomos são colados com calor e puxam menos água. A espuma EVA deixa o toque macio.",
  "Bola Katana Edge": "A mesma bola da Katana Origin, com outro desenho.",
  "Bola Aura": "Bola de treino. A capa é de TPU com relevo, sobre espuma EVA, e a costura tem proteção contra água.",
  "Bola Base": "Society costurada à mão, com capa de PU e quatro camadas de forro. O látex dá mais toque, mas perde ar mais rápido.",
  "Bola Thunder": "Igual à Base, só que com 32 gomos: fica mais redonda, no formato tradicional.",
};

export const FICHA_DAS_BOLAS: Record<string, Ficha> = {
  "Bola Katana Origin": fichaDaBola("Jogo", "16", "Termocolada", "Butílica", "68 a 70 cm", "410 a 450 g"),
  "Bola Katana Edge": fichaDaBola("Jogo", "16", "Termocolada", "Butílica", "68 a 70 cm", "410 a 450 g"),
  "Bola Aura": fichaDaBola("Treino", "16", "Costurada à máquina", "Butílica", "68 a 70 cm", "410 a 450 g"),
  "Bola Base": fichaDaBola("Society", "12", "Costurada à mão", "Látex", "68,5 a 69,5 cm", "420 a 445 g"),
  "Bola Thunder": fichaDaBola("Society", "32", "Costurada à mão", "Látex", "68,5 a 69,5 cm", "420 a 445 g"),
};

function fichaDaBola(uso: string, gomos: string, montagem: string, camara: string, circunferencia: string, peso: string): Ficha {
  return [
    ["Uso", uso],
    ["Gomos", gomos],
    ["Montagem", montagem],
    ["Câmara", camara],
    ["Circunferência", circunferencia],
    ["Peso", peso],
  ];
}

export const GUIA: { titulo: string; itens: Ficha }[] = [
  {
    titulo: "Tecnologias",
    itens: [
      ["Gel Fit", "Gel por dentro, que firma a mão na luva."],
      ["Área de soco", "Parte resistente nos dedos, para socar sem escorregar."],
      ["3D em relevo", "Relevo no dorso, que protege e ajuda no contato."],
      ["Palma estendida", "O látex desce até o punho e aumenta o contato."],
      ["Pull up", "Puxador que ajuda a calçar a luva."],
      ["Polegar envolto", "O látex da palma abraça o polegar."],
      ["Flex zone", "Relevo que evita dobra quando o punho flexiona."],
      ["Total contact wrap", "O látex cobre as laterais e os dedos, e a luva veste melhor."],
    ],
  },
  {
    titulo: "Tecidos",
    itens: [
      ["Mesh", "Flexível, deixa o ar passar."],
      ["Neoprene", "Elástico, confortável e justo na mão."],
      ["Windstopper", "Protege e dá estrutura à luva."],
      ["Breathprene", "Base que deixa a mão respirar."],
      ["Confort+", "Conforto e estrutura por dentro."],
      ["Airflex Pro", "Leve, elástico e respirável. Vai nas luvas mais avançadas."],
    ],
  },
  {
    titulo: "Punho",
    itens: [
      ["Latex strap", "Cinta de látex que fecha no punho."],
      ["Fit strap", "Cinta que ajusta melhor o punho."],
      ["360° strap", "Cintas elásticas em toda a volta do punho."],
      ["2 rounds strap", "Cinta elástica que dá duas voltas e prende mais."],
    ],
  },
  {
    titulo: "Palmas",
    itens: [
      ["UGT+", "Látex profissional: segura, dura e amortece."],
      ["UGT+ II", "A evolução do UGT+, com látex alemão mais puro."],
      ["Dura Tech", "Feito para gastar pouco, até em campo áspero."],
      ["SSG", "Látex natural com sintético. Dura mais, bom para quem começa."],
      ["SSG Pro", "Equilíbrio entre segurar e durar, para treino e jogo."],
    ],
  },
  {
    titulo: "Cortes",
    itens: [
      ["Flat", "O corte tradicional, com bastante látex na bola."],
      ["Híbrido", "Junta roll finger e negativo na mesma luva."],
      ["Negativo híbrido", "Mistura os dois cortes e fica mais justo."],
      ["Negativo", "Costura por dentro. A luva fica justa na mão."],
      ["Ergo-roll", "O látex envolve os dedos e encosta mais na bola."],
    ],
  },
];

const apelidoDe = (nome: string) =>
  nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-");
