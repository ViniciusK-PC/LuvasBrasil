/**
 * Banners e faixas da página inicial. As luvas são fotos sem fundo, em `web/public/vitrine`.
 * Para usar um banner pronto, coloque o arquivo em `web/public/banners` e preencha `foto` (1920 × 640) e,
 * se quiser, `fotoCelular` (780 × 826). Com ele, as luvas recortadas não aparecem.
 */
export type Banner = {
  etiqueta: string;
  titulo: [string, string];
  botao: string;
  href: string;
  /** Cor de destaque do texto e do botão. */
  cor: string;
  fundo: string;
  /** A da frente e a de trás. */
  luvas: [string, string];
  foto?: string;
  fotoCelular?: string;
};

export const BANNERS: Banner[] = [
  {
    etiqueta: "Scorpius 2.0 New Collection",
    titulo: ["A bola vem forte.", "A mão não abre."],
    botao: "Escolha a sua",
    href: "/produtos?modelo=Scorpius+2.0+New+Collection",
    cor: "#c8f000",
    fundo: "radial-gradient(60% 120% at 68% 45%, #4a2596 0%, #1d0f3b 50%, #090512 100%)",
    luvas: ["/vitrine/scorpius-cytron.webp", "/vitrine/scorpius-viper.webp"],
  },
  {
    etiqueta: "Zeus 2.0",
    titulo: ["Chuta de novo.", "Essa não passou."],
    botao: "Ver a Zeus 2.0",
    href: "/produtos?modelo=Zeus+2.0",
    cor: "#ff6a4d",
    fundo: "radial-gradient(60% 120% at 68% 45%, #b9b1a6 0%, #4a4540 38%, #121010 78%)",
    luvas: ["/vitrine/zeus-ember.webp", "/vitrine/zeus-carbon.webp"],
  },
  {
    etiqueta: "Kids 2.0",
    titulo: ["Mão pequena.", "Defesa grande."],
    botao: "Ver luvas infantis",
    href: "/produtos?linha=INFANTIL",
    cor: "#ffd84a",
    fundo: "radial-gradient(60% 120% at 68% 45%, #2f6df0 0%, #0c2a72 52%, #050f2c 100%)",
    luvas: ["/vitrine/kids-azul.webp", "/vitrine/kids-vermelha.webp"],
  },
];

export type Faixa = {
  /** Filtro do catálogo: escolhe os produtos da faixa e para onde ela leva. */
  filtro: string;
  titulo: string;
  frase: string;
  chamada: string;
  fundo: string;
  luvas: string[];
  /** Título da lista de produtos que vem embaixo. */
  vitrine: string;
};

export const FAIXAS: Faixa[] = [
  {
    filtro: "modelo=Scorpius+2.0+New+Collection",
    titulo: "Dia de jogo",
    frase: "New Collection",
    chamada: "Ver coleção",
    fundo: "#ef2f78",
    luvas: ["/vitrine/scorpius-venom.webp", "/vitrine/scorpius-cytron.webp", "/vitrine/scorpius-oryx.webp"],
    vitrine: "Scorpius 2.0 New Collection",
  },
  {
    filtro: "modelo=Zeus+2.0",
    titulo: "Segura firme",
    frase: "Zeus 2.0",
    chamada: "Ver coleção",
    fundo: "#e6e6e6",
    luvas: ["/vitrine/zeus-carbon.webp", "/vitrine/zeus-ember.webp", "/vitrine/zeus-stellar.webp"],
    vitrine: "Zeus 2.0",
  },
  {
    filtro: "linha=INFANTIL",
    titulo: "Começa cedo",
    frase: "Linha infantil",
    chamada: "Ver coleção",
    fundo: "#c8f000",
    luvas: ["/vitrine/kids-roxa.webp", "/vitrine/kids-azul.webp", "/vitrine/kids-vermelha.webp"],
    vitrine: "Kids 2.0",
  },
];
