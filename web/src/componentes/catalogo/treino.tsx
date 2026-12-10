import Image from "next/image";
import Link from "next/link";
import { enderecoDoModelo } from "@/lib/navegacao";

const ITENS = [
  {
    nome: "Reflexball",
    modelo: "Reflexball",
    foto: "/n1/reflexball.webp",
    frase: "Bola de treino que quica para um lado diferente a cada vez.",
    usos: ["Reação mais rápida", "Defesa e bloqueio da bola", "Agilidade e coordenação", "Treino de chute a gol", "Decisão e concentração"],
  },
  {
    nome: "Grip Socks",
    modelo: "Meia Grip Socks",
    foto: "/n1/grip-socks.webp",
    frase: "Meia que não deixa o pé escorregar dentro da chuteira.",
    usos: [
      "Pontos de silicone na sola",
      "Pé mais firme e estável na chuteira",
      "Menos energia perdida no movimento",
      "Malha leve, que respira e seca rápido",
      "Ajuste firme no pé, para jogo e treino",
    ],
  },
];

/** Os dois acessórios que o catálogo da N1 explica em detalhe. */
export function Treino({ modelos }: { modelos: Set<string | null> }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {ITENS.filter((i) => modelos.has(i.modelo)).map(({ nome, modelo, foto, frase, usos }) => (
        <li key={nome}>
          <Link href={enderecoDoModelo(modelo)} className="group flex h-full border border-risco bg-cal hover:border-tinta max-sm:flex-col">
            <span className="relative block shrink-0 max-sm:aspect-4/3 sm:w-2/5">
              <Image src={foto} alt="" fill sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 38vw, 92vw" className="object-contain p-4" />
            </span>
            <span className="flex flex-col gap-3 p-4 sm:p-6">
              <span className="titulo text-2xl group-hover:underline">{nome}</span>
              <span>{frase}</span>
              <span className="pt-1 text-sm font-bold">Para que serve</span>
              <span className="flex flex-col gap-1.5 text-sm">
                {usos.map((u) => (
                  <span key={u} className="flex items-baseline gap-2.5 before:size-1.5 before:shrink-0 before:-translate-y-0.5 before:bg-limao">
                    {u}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
