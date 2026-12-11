import type { Metadata } from "next";
import { FormularioProduto } from "@/componentes/admin/formulario-produto";
import { ehTipo } from "@/lib/rotulos";

export const metadata: Metadata = { title: "Cadastrar produto" };

export default async function PaginaNovoProduto({ searchParams }: PageProps<"/admin/produtos/novo">) {
  const { tipo } = await searchParams;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="titulo text-3xl">Cadastrar produto</h1>
      <FormularioProduto tipoInicial={ehTipo(tipo) ? tipo : undefined} />
    </div>
  );
}
