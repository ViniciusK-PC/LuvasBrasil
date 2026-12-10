import type { Categoria } from "@/lib/tipos";
import { FotoDoProduto } from "./foto-do-produto";
import { Icone } from "./icone";
import { Luva } from "./luva";

type Props = {
  src: string | null;
  nome: string;
  categoria: Categoria;
  cor1: string;
  cor2: string;
  sizes: string;
  prioridade?: boolean;
};

/** Foto do produto; sem foto, mostra a luva ilustrada ou um ícone. Precisa de um pai com `relative`. */
export function Foto({ src, nome, categoria, cor1, cor2, sizes, prioridade }: Props) {
  if (src) return <FotoDoProduto src={src} alt={nome} fill sizes={sizes} preload={prioridade} className="object-contain" />;
  if (categoria === "LUVAS") return <Luva cor1={cor1} cor2={cor2} titulo={nome || undefined} className="absolute inset-0 size-full" />;
  return <SemFoto />;
}

export function SemFoto() {
  return (
    <span className="absolute inset-0 grid place-items-center bg-neblina text-prata">
      <Icone nome="caixa" className="size-1/3" />
    </span>
  );
}
