import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { RemoverProduto } from "@/componentes/admin/remover-produto";
import { Foto } from "@/componentes/foto";
import { Preco } from "@/componentes/preco";
import { CATEGORIAS } from "@/lib/rotulos";
import { apiAdmin } from "@/lib/sessao";
import type { Pagina, ProdutoAdmin } from "@/lib/tipos";

export const metadata: Metadata = { title: "Produtos" };

const AVISOS: Record<string, string> = {
  criado: "Produto cadastrado.",
  salvo: "Alterações salvas.",
  removido: "Produto removido.",
};

export default async function PaginaProdutos({ searchParams }: PageProps<"/admin">) {
  const params = await searchParams;
  const busca = typeof params.busca === "string" ? params.busca : "";
  const pagina = /^[1-9]\d{0,3}$/.test(String(params.pagina)) ? String(params.pagina) : "1";
  const aviso = AVISOS[String(params.aviso)];

  const resultado = await apiAdmin<Pagina<ProdutoAdmin>>(`/api/admin/produtos?${new URLSearchParams({ busca, pagina })}`);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="titulo text-3xl">Produtos</h1>
        <Link href="/admin/produtos/novo" className="botao">
          Cadastrar produto
        </Link>
      </div>

      {aviso && (
        <p role="status" className=" bg-neblina p-4 font-semibold">
          {aviso}
        </p>
      )}

      <Form action="/admin" role="search" className="max-w-sm">
        <input type="search" name="busca" defaultValue={busca} aria-label="Buscar produto" placeholder="Buscar por nome, cor ou modelo" className="campo" />
      </Form>

      {resultado.itens.length === 0 ? (
        <p className=" bg-neblina p-8 text-lg">
          {busca ? `Nenhum produto com “${busca}”.` : "Nenhum produto ainda. Cadastre o primeiro."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-3xl text-left">
            <thead>
              <tr className="border-b-2 border-tinta [&>th]:py-2 [&>th]:pr-4">
                <th scope="col">Produto</th>
                <th scope="col">Preço</th>
                <th scope="col">Estoque</th>
                <th scope="col">Na loja</th>
                <th scope="col">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {resultado.itens.map((p) => (
                <tr key={p.id} className="border-b border-risco [&>td]:py-3 [&>td]:pr-4">
                  <td>
                    <div className="flex items-center gap-4">
                      <div className="relative size-14 shrink-0 overflow-hidden bg-neblina">
                        <Foto src={p.imagens[0]?.url ?? null} nome="" categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} sizes="56px" />
                      </div>
                      <div>
                        <Link href={`/admin/produtos/${p.id}`} className="font-bold hover:underline">
                          {p.nome}
                        </Link>
                        <p className="text-sm text-cinza">
                          {p.marca}, {CATEGORIAS[p.categoria].toLowerCase()}
                          {p.destaque && ", destaque"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Preco preco={p.precoCentavos} promocional={p.precoPromocionalCentavos} />
                  </td>
                  <td>
                    <Estoque produto={p} />
                  </td>
                  <td>{p.ativo ? "Sim" : <span className="text-cinza">Oculto</span>}</td>
                  <td>
                    <div className="flex items-center justify-end gap-5">
                      <Link href={`/admin/produtos/${p.id}`} className="link inline-flex min-h-11 items-center">
                        Editar<span className="sr-only"> {p.nome}</span>
                      </Link>
                      <RemoverProduto id={p.id} nome={p.nome} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {resultado.totalPaginas > 1 && (
        <nav aria-label="Páginas" className="flex items-center gap-6">
          {resultado.pagina > 1 && (
            <Link className="link" href={`/admin?${new URLSearchParams({ busca, pagina: String(resultado.pagina - 1) })}`}>
              Anterior
            </Link>
          )}
          <span className="text-cinza">
            Página {resultado.pagina} de {resultado.totalPaginas}
          </span>
          {resultado.pagina < resultado.totalPaginas && (
            <Link className="link" href={`/admin?${new URLSearchParams({ busca, pagina: String(resultado.pagina + 1) })}`}>
              Próxima
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}

function Estoque({ produto }: { produto: ProdutoAdmin }) {
  const total = produto.tamanhos.reduce((soma, t) => soma + t.estoque, 0);
  if (total === 0) return <span className="font-bold text-erro">Sem estoque</span>;
  const zerados = produto.tamanhos.filter((t) => t.estoque === 0).map((t) => t.tamanho);
  return (
    <>
      <span className="font-bold tabular-nums">{total}</span>
      {zerados.length > 0 && <p className="text-sm text-cinza">Falta {zerados.join(", ")}</p>}
    </>
  );
}
