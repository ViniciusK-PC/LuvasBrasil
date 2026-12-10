import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Topo } from "@/componentes/topo";
import { apiOuNada } from "@/lib/api";
import { dinheiro, quando } from "@/lib/formato";
import { precoNoPix, TEM_PIX } from "@/lib/preco";
import { STATUS } from "@/lib/rotulos";
import type { PedidoPublico } from "@/lib/tipos";

export const metadata: Metadata = { title: "Seu pedido", robots: { index: false } };

export default async function PaginaPedido({ params }: PageProps<"/pedido/[codigo]">) {
  const { codigo } = await params;
  const pedido = await apiOuNada<PedidoPublico>(`/api/pedidos/${encodeURIComponent(codigo)}`);
  if (!pedido) notFound();

  const aguardando = pedido.status === "AGUARDANDO_PAGAMENTO";

  return (
    <>
      <Topo
        titulo={`Pedido nº ${pedido.numero}`}
        trilha={[{ nome: "Rastreio", href: "/rastreio" }]}
        frase={aguardando ? "Recebemos seu pedido e separamos seus produtos. Vamos falar com você para combinar o frete e o pagamento." : undefined}
      >
        <p className="titulo bg-limao px-4 py-2 text-lg text-tinta">{STATUS[pedido.status]}</p>
      </Topo>

      <div className="largura flex max-w-4xl! flex-col gap-8 pt-8">
        <dl className="grid gap-px border border-risco bg-risco sm:grid-cols-[auto_1fr]">
          <div className="bg-cal p-5">
            <dt className="etiqueta pb-2 text-cinza">Feito em</dt>
            <dd className="font-bold">{quando(pedido.criadoEm)}</dd>
          </div>
          <div className="bg-cal p-5">
            <dt className="etiqueta pb-2 text-cinza">Código para rastrear</dt>
            <dd className="font-bold break-all">{pedido.codigo}</dd>
          </div>
        </dl>
        <ul className="border-t-2 border-tinta">
          {pedido.itens.map((i, n) => (
            <li key={n} className="flex justify-between gap-4 border-b border-risco py-3.5">
              <span>
                {i.quantidade} × {i.produtoNome}, tamanho {i.tamanho}
              </span>
              <span className="tabular-nums">{dinheiro(i.precoUnitarioCentavos * i.quantidade)}</span>
            </li>
          ))}
          <li className="flex items-baseline justify-between gap-4 pt-4">
            Total
            <span className="titulo text-3xl tabular-nums">{dinheiro(pedido.totalCentavos)}</span>
          </li>
          {aguardando && TEM_PIX && (
            <li className="pt-2 text-right">
              ou <strong className="bg-limao px-1.5 py-0.5 tabular-nums">{dinheiro(precoNoPix(pedido.totalCentavos))} no Pix</strong>
            </li>
          )}
        </ul>
        <Link href="/produtos" className="botao-linha self-start">
          Continuar comprando
        </Link>
      </div>
    </>
  );
}
