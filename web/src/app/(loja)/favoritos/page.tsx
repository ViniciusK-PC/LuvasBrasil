import type { Metadata } from "next";
import { Favoritos } from "@/componentes/favoritos";
import { Topo } from "@/componentes/topo";

export const metadata: Metadata = { title: "Favoritos" };

export default function PaginaFavoritos() {
  return (
    <>
      <Topo titulo="Favoritos" frase="Os produtos que você guardou. Eles ficam salvos neste navegador." />
      <Favoritos />
    </>
  );
}
