import { fichaCompleta, type LinhaMontada } from "@/lib/catalogo";
import { CORTES } from "@/lib/rotulos";
import { CartaoDoCatalogo, FichaTecnica, FotoDoCatalogo, Grade, TabelaDeTamanho } from "./pecas";

type Props = { linha: LinhaMontada; numero: number; total: number };

/** Uma linha de luva: foto, ficha técnica, tamanhos e todas as cores. */
export function LinhaDoCatalogo({ linha, numero, total }: Props) {
  const { id, nome, capa, frase, goleiros, medidas, produtos } = linha;
  const doisDigitos = (n: number) => String(n).padStart(2, "0");

  return (
    <section id={id} aria-labelledby={`titulo-${id}`} className="scroll-mt-16 border-t border-risco pt-10 sm:pt-14 lg:scroll-mt-18">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <FotoDoCatalogo
          produto={capa}
          sizes="(min-width: 64rem) 40vw, 92vw"
          className="border border-risco max-lg:aspect-4/3 lg:min-h-96"
        />
        <div className="flex flex-col gap-6 self-center">
          <div>
            <p className="etiqueta tracking-[0.2em] text-cinza tabular-nums">
              Linha {doisDigitos(numero)} / {doisDigitos(total)}
            </p>
            <h3 id={`titulo-${id}`} className="titulo pt-2.5 text-5xl sm:text-6xl">
              {nome}
            </h3>
            {frase && <p className="pt-3 text-lg">{frase}</p>}
            {goleiros.length > 0 && (
              <p className="pt-2 text-sm text-cinza">
                <span className="font-bold text-tinta">Goleiros que usam:</span> {goleiros.join(", ")}
              </p>
            )}
          </div>
          <div className={`grid gap-x-10 gap-y-8 ${medidas.length > 0 ? "xl:grid-cols-[3fr_2fr]" : ""}`}>
            <div>
              <h4 className="pb-2.5 text-sm font-bold">Ficha técnica</h4>
              <FichaTecnica itens={fichaCompleta(linha)} />
            </div>
            {medidas.length > 0 && <TabelaDeTamanho titulo="Guia de tamanho" colunas={["Comprimento", "Largura"]} linhas={medidas} />}
          </div>
        </div>
      </div>

      <h4 className="titulo marcador flex items-center gap-2.5 pt-10 pb-4 text-xl">
        {produtos.length === 1 ? "1 opção" : `${produtos.length} opções`}
      </h4>
      <Grade>
        {produtos.map((p) => (
          <CartaoDoCatalogo key={p.slug} produto={p} detalhe={p.corte ? `Corte ${CORTES[p.corte].toLowerCase()}` : undefined} />
        ))}
      </Grade>
    </section>
  );
}
