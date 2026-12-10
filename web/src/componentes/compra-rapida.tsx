"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { abrirCarrinho, adicionar } from "@/lib/carrinho";
import { tamanhoUnico } from "@/lib/tamanho";
import { tipoDoProduto } from "@/lib/rotulos";
import type { ProdutoResumo } from "@/lib/tipos";
import { BlocoDePreco } from "./bloco-de-preco";
import { Dialogo } from "./dialogo";
import { EscolhaTamanho } from "./escolha-tamanho";
import { Foto } from "./foto";
import { Icone } from "./icone";

type Props = { produto: ProdutoResumo; aberta: boolean; aoFechar: () => void };

/** Janela para comprar sem sair do catálogo. */
export function CompraRapida({ produto, aberta, aoFechar }: Props) {
  return (
    <Dialogo
      aberto={aberta}
      aoFechar={aoFechar}
      rotulo={produto.nome}
      className="m-auto max-h-[calc(100dvh-2rem)]! w-[min(94vw,56rem)] overflow-y-auto bg-cal text-left text-tinta"
    >
      <Conteudo produto={produto} aoFechar={aoFechar} />
    </Dialogo>
  );
}

function Conteudo({ produto: p, aoFechar }: Omit<Props, "aberta">) {
  const router = useRouter();
  const [id, setId] = useState<number | null>(tamanhoUnico(p.tamanhos));
  const [falta, setFalta] = useState(false);
  const escolhido = p.tamanhos.find((t) => t.id === id);

  function comprar(irParaFinalizar: boolean) {
    if (!escolhido) {
      setFalta(true);
      return;
    }
    adicionar(escolhido.id, 1, escolhido.estoque);
    aoFechar();
    if (irParaFinalizar) router.push("/finalizar");
    else abrirCarrinho();
  }

  return (
    <div className="relative grid gap-x-8 gap-y-4 p-5 sm:p-10 md:grid-cols-2">
      <button type="button" aria-label="Fechar" onClick={aoFechar} className="absolute top-2 right-2 z-1 grid size-11 place-items-center sm:top-4 sm:right-4">
        <Icone nome="fechar" className="size-5" />
      </button>
      <div className="relative mx-auto aspect-5/6 w-full max-w-52 self-center md:max-w-none">
        <Foto src={p.imagem} nome={p.nome} categoria={p.categoria} cor1={p.corPrimaria} cor2={p.corSecundaria} sizes="(min-width: 768px) 400px, 208px" />
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5 pr-8">
          <span className="mb-1.5 h-1 w-10 bg-limao" />
          <p className="text-sm text-cinza">{tipoDoProduto(p)}</p>
          <p className="titulo text-2xl">{p.nome}</p>
        </div>
        <BlocoDePreco preco={p.precoCentavos} promocional={p.precoPromocionalCentavos} />
        <EscolhaTamanho
          tamanhos={p.tamanhos}
          escolhido={id}
          erro={falta}
          aoEscolher={(novo) => {
            setId(novo);
            setFalta(false);
          }}
        />
        <div className="flex flex-col gap-2.5">
          <button type="button" onClick={() => comprar(false)} className="botao min-h-13">
            {escolhido ? "Adicionar ao carrinho" : "Selecionar tamanho para prosseguir"}
          </button>
          <button type="button" onClick={() => comprar(true)} className="botao-linha min-h-13">
            Compre já
          </button>
        </div>
        <Link href={`/produtos/${p.slug}`} className="titulo link self-start text-sm">
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}
