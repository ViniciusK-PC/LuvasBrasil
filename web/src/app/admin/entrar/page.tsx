import type { Metadata } from "next";
import { FormularioEntrar } from "@/componentes/admin/formulario-entrar";
import { Marca } from "@/componentes/marca";

export const metadata: Metadata = { title: "Entrar" };

export default function PaginaEntrar() {
  return (
    <main className="bg-tinta grid flex-1 place-items-center p-4">
      <div className="flex w-full max-w-sm flex-col gap-6 bg-cal p-8">
        <Marca />
        <h1 className="text-xl font-bold">Entrar no painel</h1>
        <FormularioEntrar />
      </div>
    </main>
  );
}
