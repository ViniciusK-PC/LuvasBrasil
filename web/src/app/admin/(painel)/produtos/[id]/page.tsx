import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormularioProduto } from "@/componentes/admin/formulario-produto";
import { Fotos } from "@/componentes/admin/fotos";
import { ErroDaApi } from "@/lib/api";
import { apiAdmin } from "@/lib/sessao";
import type { ProdutoAdmin } from "@/lib/tipos";

export const metadata: Metadata = { title: "Editar produto" };

async function buscar(id: string) {
  if (!/^\d{1,15}$/.test(id)) notFound();
  try {
    return await apiAdmin<ProdutoAdmin>(`/api/admin/produtos/${id}`);
  } catch (e) {
    if (e instanceof ErroDaApi && e.status === 404) notFound();
    throw e;
  }
}

export default async function PaginaEditarProduto({ params, searchParams }: PageProps<"/admin/produtos/[id]">) {
  const produto = await buscar((await params).id);
  const { aviso } = await searchParams;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="titulo text-3xl">{produto.nome}</h1>
        {produto.ativo && (
          <Link href={`/produtos/${produto.slug}`} className="link">
            Ver na loja
          </Link>
        )}
      </div>
      {aviso === "fotos" && (
        <p role="alert" className=" bg-erro-fundo p-4 font-semibold text-erro">
          O produto foi cadastrado, mas as fotos não foram aceitas. Use JPG, PNG ou WebP de até 5 MB e envie de novo aqui embaixo.
        </p>
      )}
      <Fotos produto={produto} />
      <FormularioProduto key={produto.id} produto={produto} />
    </div>
  );
}
