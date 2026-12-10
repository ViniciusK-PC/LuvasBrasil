const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dataHora = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export function dinheiro(centavos: number) {
  return real.format(centavos / 100);
}

export function quando(iso: string) {
  return dataHora.format(new Date(iso));
}

/** "1.499,90", "1.300" ou "149.9" → centavos. Devolve null se não for um valor válido. */
export function lerDinheiro(texto: string): number | null {
  const limpo = texto.replace(/[R$\s]/g, "");
  const pontoEhMilhar = limpo.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(limpo);
  const normal = pontoEhMilhar ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
  if (!/^\d+(\.\d{1,2})?$/.test(normal)) return null;
  return Math.round(Number(normal) * 100);
}

/** Centavos → "149,90", para preencher o campo de preço. */
export function dinheiroParaCampo(centavos: number | null | undefined) {
  return centavos == null ? "" : (centavos / 100).toFixed(2).replace(".", ",");
}

export function telefone(digitos: string) {
  return digitos.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}

export function cep(digitos: string) {
  return digitos.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}
