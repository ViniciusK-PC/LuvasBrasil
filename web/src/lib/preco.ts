import { CONDICOES } from "./loja";

/** Todos os valores que a loja mostra a partir do preço cadastrado. */
export function condicoes(precoCentavos: number, promocionalCentavos: number | null) {
  const venda = promocionalCentavos ?? precoCentavos;
  const pix = precoNoPix(venda);
  return {
    venda,
    /** Preço riscado, quando há promoção. */
    de: promocionalCentavos === null ? null : precoCentavos,
    pix,
    economiaNoPix: venda - pix,
    /** Desconto total em relação ao preço cheio. */
    desconto: Math.round((1 - pix / precoCentavos) * 100),
    parcela: CONDICOES.parcelas > 1 ? Math.ceil(venda / CONDICOES.parcelas) : null,
  };
}

export function precoNoPix(centavos: number) {
  return Math.round((centavos * (100 - CONDICOES.descontoPix)) / 100);
}

export const TEM_PIX = CONDICOES.descontoPix > 0;

/** Selo da foto: "19% off no Pix". */
export function selo(desconto: number) {
  return desconto > 0 ? `${desconto}% off${TEM_PIX ? " no Pix" : ""}` : null;
}
