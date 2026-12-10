import { Banners } from "@/componentes/banners";
import { Cortes } from "@/componentes/cortes";
import { Faixa } from "@/componentes/faixa";
import { Vazio } from "@/componentes/vazio";
import { Vitrine } from "@/componentes/vitrine";
import { api } from "@/lib/api";
import { LOJA } from "@/lib/loja";
import { CATEGORIAS_DO_MENU } from "@/lib/navegacao";
import type { Pagina, ProdutoResumo } from "@/lib/tipos";
import { FAIXAS } from "@/lib/vitrine";

const buscar = (filtro: string) => api<Pagina<ProdutoResumo>>(`/api/produtos?porPagina=12&${filtro}`, { guardar: true });

const OUTRAS_CATEGORIAS = CATEGORIAS_DO_MENU.filter((c) => c.categoria !== "LUVAS");

export default async function Inicio() {
  const [destaques, novidades, porFaixa, porCategoria] = await Promise.all([
    buscar("destaque=true"),
    buscar("umPorModelo=true"),
    Promise.all(FAIXAS.map((f) => buscar(f.filtro))),
    Promise.all(OUTRAS_CATEGORIAS.map((c) => buscar(`umPorModelo=true&categoria=${c.categoria}`))),
  ]);
  const primeira = destaques.total > 0 ? destaques : novidades;

  return (
    <>
      <h1 className="sr-only">
        {LOJA.nome}: {LOJA.descricao}
      </h1>
      <Banners />

      {primeira.total === 0 && (
        <Vazio inicio="Os produtos estão" destaque="chegando" frase="Volte em breve para ver a primeira coleção." acao={<></>} />
      )}
      <Vitrine titulo={destaques.total > 0 ? "Destaques" : "Novidades"} produtos={primeira.itens} total={primeira.total} href="/produtos" />

      {FAIXAS.map((faixa, i) => (
        <div key={faixa.filtro}>
          {porFaixa[i].total > 0 && (
            <>
              <Faixa faixa={faixa} />
              <Vitrine titulo={faixa.vitrine} produtos={porFaixa[i].itens} total={porFaixa[i].total} href={`/produtos?${faixa.filtro}`} />
            </>
          )}
          {i === 1 && <Cortes />}
        </div>
      ))}

      {OUTRAS_CATEGORIAS.map(({ categoria, nome, href }, i) => (
        <Vitrine key={categoria} titulo={nome} produtos={porCategoria[i].itens} total={porCategoria[i].total} href={href} />
      ))}
    </>
  );
}
