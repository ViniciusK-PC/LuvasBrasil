import Link from "next/link";
import { Marca } from "@/componentes/marca";
import { sair } from "../acoes";

export default function LayoutPainel({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="bg-tinta text-cal">
        <div className="largura flex flex-wrap items-center gap-x-8 gap-y-1 py-3">
          <Link href="/admin" aria-label="Painel, produtos">
            <Marca />
          </Link>
          <nav aria-label="Painel" className="flex gap-6 font-medium">
            <Link href="/admin" className="inline-flex min-h-11 items-center hover:underline">
              Produtos
            </Link>
            <Link href="/admin/pedidos" className="inline-flex min-h-11 items-center hover:underline">
              Pedidos
            </Link>
            <Link href="/admin/atacado" className="inline-flex min-h-11 items-center hover:underline">
              Atacado N1
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-6">
            <Link href="/" className="inline-flex min-h-11 items-center hover:underline">
              Ver a loja
            </Link>
            <form action={sair}>
              <button className="min-h-11 hover:underline">Sair</button>
            </form>
          </div>
        </div>
      </header>
      <main className="largura flex-1 py-10">{children}</main>
    </>
  );
}
