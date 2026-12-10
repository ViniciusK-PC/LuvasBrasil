import type { Metadata } from "next";
import Form from "next/form";
import { redirect } from "next/navigation";
import { Topo } from "@/componentes/topo";
import { apiOuNada } from "@/lib/api";
import type { PedidoPublico } from "@/lib/tipos";

export const metadata: Metadata = { title: "Rastrear pedido" };

const CODIGO = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

export default async function PaginaRastreio({ searchParams }: PageProps<"/rastreio">) {
  const { codigo } = await searchParams;
  const digitado = typeof codigo === "string" ? codigo.trim() : "";

  // Aceita o código sozinho ou o endereço inteiro da página do pedido.
  const encontrado = digitado.match(CODIGO)?.[0].toLowerCase();
  if (encontrado && (await apiOuNada<PedidoPublico>(`/api/pedidos/${encontrado}`))) {
    redirect(`/pedido/${encontrado}`);
  }

  return (
    <>
      <Topo titulo="Rastreio" frase="Cole o código que apareceu quando você fez o pedido para ver como ele está." />
      <div className="largura max-w-3xl! pt-8">
        <Form action="/rastreio" className="flex flex-col gap-3">
          <label htmlFor="codigo" className="text-sm font-bold uppercase">
            Código do pedido
          </label>
          <div className="flex">
            <input
              id="codigo"
              name="codigo"
              required
              defaultValue={digitado}
              autoComplete="off"
              aria-invalid={digitado ? true : undefined}
              aria-describedby={digitado ? "codigo-erro" : undefined}
              className="campo min-h-13 min-w-0 flex-1"
            />
            <button className="botao min-h-13">Rastrear</button>
          </div>
          {digitado && (
            <p id="codigo-erro" role="alert" className="font-bold text-erro">
              Não achamos um pedido com esse código. Confira se ele foi copiado inteiro.
            </p>
          )}
        </Form>
      </div>
    </>
  );
}
