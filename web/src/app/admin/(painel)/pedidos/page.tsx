import type { Metadata } from "next";
import Link from "next/link";
import { dinheiro, quando } from "@/lib/formato";
import { STATUS } from "@/lib/rotulos";
import { apiAdmin } from "@/lib/sessao";
import type { PedidoLinha } from "@/lib/tipos";

export const metadata: Metadata = { title: "Pedidos" };

export default async function PaginaPedidos({ searchParams }: PageProps<"/admin/pedidos">) {
  const { status } = await searchParams;
  const filtro = typeof status === "string" && Object.hasOwn(STATUS, status) ? status : "";
  const pedidos = await apiAdmin<PedidoLinha[]>(`/api/admin/pedidos${filtro && `?status=${filtro}`}`);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="titulo text-3xl">Pedidos</h1>
      <nav aria-label="Situação" className="flex flex-wrap gap-2">
        {[["", "Todos"], ...Object.entries(STATUS)].map(([valor, nome]) => (
          <Link
            key={valor}
            href={valor ? `/admin/pedidos?status=${valor}` : "/admin/pedidos"}
            aria-current={filtro === valor ? "true" : undefined}
            className="inline-flex min-h-11 items-center bg-neblina px-4 font-medium hover:bg-risco aria-[current]:bg-tinta aria-[current]:text-cal"
          >
            {nome}
          </Link>
        ))}
      </nav>

      {pedidos.length === 0 ? (
        <p className=" bg-neblina p-8 text-lg">{filtro ? "Nenhum pedido nesta situação." : "Nenhum pedido ainda."}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-2xl text-left">
            <thead>
              <tr className="border-b-2 border-tinta [&>th]:py-2 [&>th]:pr-4">
                <th scope="col">Pedido</th>
                <th scope="col">Cliente</th>
                <th scope="col">Feito em</th>
                <th scope="col">Situação</th>
                <th scope="col" className="text-right">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.numero} className="border-b border-risco [&>td]:py-3 [&>td]:pr-4">
                  <td>
                    <Link href={`/admin/pedidos/${p.numero}`} className="link font-bold">
                      nº {p.numero}
                    </Link>
                  </td>
                  <td>{p.clienteNome}</td>
                  <td className="tabular-nums">{quando(p.criadoEm)}</td>
                  <td>{STATUS[p.status]}</td>
                  <td className="text-right font-bold tabular-nums">{dinheiro(p.totalCentavos)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
