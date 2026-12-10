import Link from "next/link";
import type { ReactNode } from "react";
import { telefone } from "@/lib/formato";
import { CONTATO, LOJA } from "@/lib/loja";
import { CATEGORIAS_DO_MENU } from "@/lib/navegacao";
import { LINHAS } from "@/lib/rotulos";
import { Icone, type NomeDeIcone } from "./icone";
import { Marca } from "./marca";

const SELOS: { icone: NomeDeIcone; etiqueta: string; titulo: string; frase: string }[] = [
  { icone: "escudo", etiqueta: "Produtos", titulo: "100% originais", frase: "N1 Goalkeeper" },
  { icone: "caminhao", etiqueta: "Pedido", titulo: "Acompanhe pelo site", frase: "Um link só seu" },
  { icone: "regua", etiqueta: "Tamanho", titulo: "Tabela de medidas", frase: "Em todas as luvas" },
  { icone: "cartao", etiqueta: "Pagamento", titulo: "Combinado com você", frase: "Depois do pedido" },
];

export function Rodape() {
  const temContato = CONTATO.whatsapp || CONTATO.email || CONTATO.instagram;

  return (
    <>
      <div className="mt-12 overflow-hidden pt-4" aria-hidden="true">
        <div className="relative z-1 -mx-2 -rotate-[0.5deg] bg-limao py-3.5">
          <div className="letreiro flex w-max">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className="titulo flex items-center gap-6 pr-6 text-base font-normal! tracking-[0.2em] whitespace-nowrap after:size-1.5 after:rounded-full after:bg-tinta">
                {LOJA.grito}
              </span>
            ))}
          </div>
        </div>
      </div>

      <footer className="-mt-5 bg-tinta pt-20 pb-8 text-prata">
        <div className="largura flex flex-col gap-12">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="flex flex-col gap-5">
              <span className="text-cal">
                <Marca className="w-64" />
              </span>
              <p className="max-w-xs leading-relaxed">{LOJA.descricao}</p>
              {temContato && (
                <ul className="flex flex-col gap-1 text-cal">
                  {CONTATO.whatsapp && (
                    <Contato icone="whatsapp" href={`https://wa.me/55${CONTATO.whatsapp}`}>
                      {telefone(CONTATO.whatsapp)}
                    </Contato>
                  )}
                  {CONTATO.email && (
                    <Contato icone="carta" href={`mailto:${CONTATO.email}`}>
                      {CONTATO.email}
                    </Contato>
                  )}
                  {CONTATO.instagram && (
                    <Contato icone="instagram" href={`https://www.instagram.com/${CONTATO.instagram}/`}>
                      @{CONTATO.instagram}
                    </Contato>
                  )}
                </ul>
              )}
            </div>
            <Coluna titulo="Produtos" itens={[["/produtos", "Todos os produtos"], ["/catalogo", "Catálogo"], ...CATEGORIAS_DO_MENU.map(({ href, nome }) => [href, nome])]} />
            <Coluna titulo="Luvas" itens={Object.entries(LINHAS).map(([v, n]) => [`/produtos?linha=${v}`, n])} />
            <Coluna
              titulo="Sua compra"
              itens={[
                ["/carrinho", "Carrinho"],
                ["/favoritos", "Favoritos"],
                ["/rastreio", "Rastrear pedido"],
              ]}
            />
          </div>

          <ul className="grid gap-3 border-t border-fio pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {SELOS.map(({ icone, etiqueta, titulo, frase }) => (
              <li key={titulo} className="flex items-center gap-3 border border-fio bg-carvao p-4">
                <span className="grid size-9.5 shrink-0 place-items-center bg-limao text-tinta">
                  <Icone nome={icone} className="size-5" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="etiqueta">{etiqueta}</span>
                  <span className="titulo text-cal">{titulo}</span>
                  <span className="text-xs">{frase}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="text-center text-xs">{LOJA.nome}. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

function Coluna({ titulo, itens }: { titulo: string; itens: string[][] }) {
  return (
    <nav aria-label={titulo}>
      <h2 className="titulo marcador flex items-center gap-2.5 pb-3 text-lg text-cal">{titulo}</h2>
      <ul>
        {itens.map(([href, nome]) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-9 items-center text-sm hover:text-limao">
              {nome}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Contato({ icone, href, children }: { icone: NomeDeIcone; href: string; children: ReactNode }) {
  return (
    <li>
      <a href={href} className="inline-flex min-h-9 items-center gap-2.5 font-bold hover:text-limao">
        <Icone nome={icone} className="size-5 text-limao" />
        {children}
      </a>
    </li>
  );
}
