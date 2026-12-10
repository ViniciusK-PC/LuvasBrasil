"use client";

import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "loader" | "src"> & { src: string };

/** Cada foto de produto já vem pronta em dois tamanhos: a normal e a pequena, em /uploads/p. */
export function FotoDoProduto({ alt, ...props }: Props) {
  return <Image {...props} alt={alt} loader={({ src, width }) => (width > 640 ? src : src.replace("/uploads/", "/uploads/p/"))} />;
}
