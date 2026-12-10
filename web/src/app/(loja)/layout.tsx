import { unstable_rethrow as relancar } from "next/navigation";
import { Avisos } from "@/componentes/avisos";
import { Cabecalho } from "@/componentes/cabecalho";
import { Campanha } from "@/componentes/campanha";
import { Rodape } from "@/componentes/rodape";
import { api } from "@/lib/api";
import type { Modelo } from "@/lib/tipos";

/** Sem a API, o menu abre só com as categorias, e a página mostra o próprio aviso de erro. */
async function buscarModelos(): Promise<Modelo[]> {
  try {
    return await api<Modelo[]>("/api/modelos", { guardar: true });
  } catch (e) {
    relancar(e);
    return [];
  }
}

export default async function LayoutLoja({ children }: LayoutProps<"/">) {
  const modelos = await buscarModelos();
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-cal focus:p-3">
        Ir para o conteúdo
      </a>
      <Campanha />
      <Avisos />
      <Cabecalho modelos={modelos} />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Rodape />
    </>
  );
}
