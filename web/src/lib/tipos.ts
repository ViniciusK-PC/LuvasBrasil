export type Categoria = "LUVAS" | "ROUPAS" | "ACESSORIOS";
/** O que o produto é, para separar no painel. */
export type Tipo =
  | "LUVA"
  | "CAMISA"
  | "CAMISETA"
  | "CALCA"
  | "SHORT"
  | "CASACO"
  | "OUTRA_ROUPA"
  | "BOLA"
  | "BOLSA"
  | "MEIA"
  | "OUTRO_ACESSORIO";
export type Linha = "PROFISSIONAL" | "INICIANTE" | "INFANTIL";
export type Corte = "ROLL" | "FLAT" | "NEGATIVO" | "HIBRIDO";
export type Cor =
  | "PRETO"
  | "BRANCO"
  | "CINZA"
  | "AZUL"
  | "VERDE"
  | "NEON"
  | "AMARELO"
  | "LARANJA"
  | "VERMELHO"
  | "ROSA"
  | "ROXO";
export type StatusPedido = "AGUARDANDO_PAGAMENTO" | "PAGO" | "ENVIADO" | "ENTREGUE" | "CANCELADO";

export type Tamanho = { id: number; tamanho: string; estoque: number };

type ProdutoBase = {
  nome: string;
  slug: string;
  marca: string;
  categoria: Categoria;
  modelo: string | null;
  /** Só as luvas têm linha e corte, e nem todas informam. */
  linha: Linha | null;
  corte: Corte | null;
  precoCentavos: number;
  precoPromocionalCentavos: number | null;
  corPrimaria: string;
  corSecundaria: string;
  tamanhos: Tamanho[];
};

export type ProdutoResumo = ProdutoBase & { imagem: string | null };

export type ProdutoDetalhe = ProdutoBase & {
  descricao: string;
  palma: string;
  protecaoDedos: boolean;
  imagens: string[];
  /** O mesmo produto em outras cores, contando com ele. Vazio quando só existe esta. */
  cores: OpcaoDeCor[];
};

export type OpcaoDeCor = {
  nome: string;
  slug: string;
  cor: Cor;
  corte: Corte | null;
  corPrimaria: string;
  corSecundaria: string;
  imagem: string | null;
};

export type ProdutoAdmin = ProdutoBase & {
  id: number;
  tipo: Tipo;
  descricao: string;
  palma: string;
  protecaoDedos: boolean;
  destaque: boolean;
  ativo: boolean;
  imagens: { id: number; url: string }[];
};

export type Pagina<T> = { itens: T[]; pagina: number; totalPaginas: number; total: number };

export type Modelo = { categoria: Categoria; modelo: string };

export type Filtros = { marcas: string[]; tamanhos: string[]; cores: Cor[] };

export type ItemCarrinho = {
  variacaoId: number;
  nome: string;
  slug: string;
  categoria: Categoria;
  tamanho: string;
  precoCentavos: number;
  estoque: number;
  imagem: string | null;
  corPrimaria: string;
  corSecundaria: string;
};

export type ItemPedido = {
  produtoNome: string;
  tamanho: string;
  quantidade: number;
  precoUnitarioCentavos: number;
};

export type PedidoPublico = {
  numero: number;
  codigo: string;
  status: StatusPedido;
  totalCentavos: number;
  criadoEm: string;
  itens: ItemPedido[];
};

export type PedidoLinha = {
  numero: number;
  status: StatusPedido;
  clienteNome: string;
  totalCentavos: number;
  criadoEm: string;
};

export type PedidoAdmin = PedidoLinha & {
  clienteEmail: string;
  clienteTelefone: string;
  cep: string;
  rua: string;
  numeroEndereco: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  itens: ItemPedido[];
};

/** Resposta de formulário: mensagem geral e erros por campo. */
export type Falha = { mensagem: string; erros: Record<string, string> };
