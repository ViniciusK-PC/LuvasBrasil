import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MudarStatus } from "@/componentes/admin/mudar-status";
import { ErroDaApi } from "@/lib/api";
import { cep, dinheiro, quando, telefone } from "@/lib/formato";
import { apiAdmin } from "@/lib/sessao";
import type { PedidoAdmin } from "@/lib/tipos";

export const metadata: Metadata = { title: "Pedido" };

async function buscar(id: string) {
  if (!/^\d{1,15}$/.test(id)) notFound();
  try {
    return await apiAdmin<PedidoAdmin>(`/api/admin/pedidos/${id}`);
  } catch (e) {
    if (e instanceof ErroDaApi && e.status === 404) notFound();
    throw e;
  }
}

export default async function PaginaPedidoAdmin({ params }: PageProps<"/admin/pedidos/[id]">) {
  const p = await buscar((await params).id);
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <Link href="/admin/pedidos" className="link self-start">
          Pedidos
        </Link>
        <h1 className="titulo pt-2 text-3xl">Pedido nº {p.numero}</h1>
        <p className="text-cinza">{quando(p.criadoEm)}</p>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
        <ul className="border-t border-risco">
          {p.itens.map((i, n) => (
            <li key={n} className="flex justify-between gap-4 border-b border-risco py-3">
              <span>
                {i.quantidade} × <strong>{i.produtoNome}</strong>, tamanho {i.tamanho}
              </span>
              <span className="tabular-nums">{dinheiro(i.precoUnitarioCentavos * i.quantidade)}</span>
            </li>
          ))}
          <li className="flex items-baseline justify-between gap-4 py-4">
            Total
            <span className="text-2xl font-bold tabular-nums">{dinheiro(p.totalCentavos)}</span>
          </li>
        </ul>

        <div className="flex flex-col gap-6 bg-neblina p-6">
          <MudarStatus key={p.status} numero={p.numero} status={p.status} />
          <section>
            <h2 className="pb-1 font-bold">Cliente</h2>
            <p>{p.clienteNome}</p>
            <p>
              <a href={`mailto:${p.clienteEmail}`} className="link break-all">
                {p.clienteEmail}
              </a>
            </p>
            <p>
              <a href={`https://wa.me/55${p.clienteTelefone}`} target="_blank" rel="noreferrer" className="link">
                {telefone(p.clienteTelefone)} no WhatsApp
              </a>
            </p>
          </section>
          <section>
            <h2 className="pb-1 font-bold">Entrega</h2>
            <address className="not-italic">
              {p.rua}, {p.numeroEndereco}
              {p.complemento && `, ${p.complemento}`}
              <br />
              {p.bairro}
              <br />
              {p.cidade}, {p.uf}
              <br />
              CEP {cep(p.cep)}
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
