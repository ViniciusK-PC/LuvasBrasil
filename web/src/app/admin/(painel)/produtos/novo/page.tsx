import type { Metadata } from "next";
import { FormularioProduto } from "@/componentes/admin/formulario-produto";

export const metadata: Metadata = { title: "Cadastrar produto" };

export default function PaginaNovoProduto() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="titulo text-3xl">Cadastrar produto</h1>
      <FormularioProduto />
    </div>
  );
}
