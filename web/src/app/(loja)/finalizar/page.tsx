import type { Metadata } from "next";
import { Finalizar } from "@/componentes/finalizar";
import { Topo } from "@/componentes/topo";

export const metadata: Metadata = { title: "Finalizar pedido" };

export default function PaginaFinalizar() {
  return (
    <>
      <Topo titulo="Finalizar pedido" trilha={[{ nome: "Carrinho", href: "/carrinho" }]} />
      <div className="largura pt-8">
        <Finalizar />
      </div>
    </>
  );
}
