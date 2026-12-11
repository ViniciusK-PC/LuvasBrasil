import type { Metadata } from "next";
import { AbrirAtacado } from "@/componentes/admin/abrir-atacado";

export const metadata: Metadata = { title: "Atacado N1" };

export default function PaginaAtacado() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo text-3xl">Atacado N1</h1>
      <div className="flex max-w-2xl flex-col gap-5 bg-neblina p-6 sm:p-8">
        <p className="text-lg">
          Entre na sua conta de revendedor para comprar da N1, acompanhar seus pedidos e ver seus boletos.
        </p>
        <AbrirAtacado />
        <p className="text-cinza">
          O site da N1 abre numa janela por cima do painel. Para voltar, é só fechar a janela.
        </p>
      </div>
    </div>
  );
}
