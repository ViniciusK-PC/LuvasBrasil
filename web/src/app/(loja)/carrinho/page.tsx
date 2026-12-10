import type { Metadata } from "next";
import { Carrinho } from "@/componentes/carrinho";
import { Topo } from "@/componentes/topo";

export const metadata: Metadata = { title: "Carrinho" };

export default function PaginaCarrinho() {
  return (
    <>
      <Topo titulo="Carrinho" />
      <div className="largura pt-8">
        <Carrinho />
      </div>
    </>
  );
}
