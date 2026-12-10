import type { Metadata } from "next";
import { Archivo, Roboto, Roboto_Condensed } from "next/font/google";
import { DesenhoDaLuva } from "@/componentes/desenho-da-luva";
import { DesenhoDaMarca } from "@/componentes/marca";
import { LOJA } from "@/lib/loja";
import "./globals.css";

const texto = Roboto({ subsets: ["latin"], variable: "--fonte-texto" });
const titulo = Roboto_Condensed({ subsets: ["latin"], style: ["normal", "italic"], variable: "--fonte-titulo" });
const largo = Archivo({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--fonte-largo" });

export const metadata: Metadata = {
  title: { default: `${LOJA.nome}: tudo para o goleiro`, template: `%s | ${LOJA.apelido}` },
  description: LOJA.descricao,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${titulo.variable} ${largo.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <DesenhoDaLuva />
        <DesenhoDaMarca />
        {children}
      </body>
    </html>
  );
}
