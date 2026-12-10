import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { Icone } from "../icone";

const NUMEROS = [
  ["+300", "goleiros profissionais"],
  ["+1 milhão", "de clientes atendidos"],
  ["+50", "países"],
];

/** Capa do catálogo. */
export function Abertura() {
  return (
    <section id="inicio" data-parte="inicio" className="relative scroll-mt-16 overflow-hidden bg-tinta text-cal lg:scroll-mt-18">
      <p aria-hidden="true" className="titulo contorno absolute top-6 left-1/2 -translate-x-1/2 text-[clamp(6rem,20vw,18rem)] whitespace-nowrap select-none">
        N1 2026
      </p>
      <div className="largura relative grid items-end gap-x-10 gap-y-8 pt-10 lg:grid-cols-[6fr_5fr] lg:pt-14">
        <div className="flex flex-col gap-6 self-center lg:pb-16">
          <nav aria-label="Você está em" className="etiqueta flex gap-x-4 tracking-[0.12em] text-prata">
            <Link href="/" className="hover:text-limao">
              Página inicial
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-limao">
              Catálogo
            </span>
          </nav>
          <Image src="/n1/logo.png" alt="N1 Goalkeeper, Be the N1" width={1120} height={576} className="h-auto w-44 invert sm:w-52" />
          <h1 className="titulo text-[clamp(2.75rem,6vw,5rem)]">Catálogo 2026</h1>
          <p className="max-w-lg text-lg leading-relaxed text-prata">
            A coleção completa da N1 Goalkeeper, que você compra aqui na nossa loja. Luvas, roupas, bolas e acessórios, com ficha técnica, guia
            de tamanho e todas as cores.
          </p>
          <Form action="/produtos" role="search" className="flex w-full max-w-128 bg-cal text-tinta">
            <input
              type="search"
              name="busca"
              required
              aria-label="Buscar produtos"
              placeholder="Buscar luva, roupa ou bola"
              className="min-h-12 min-w-0 flex-1 px-4 outline-none placeholder:text-cinza focus-visible:outline-3 focus-visible:outline-limao"
            />
            <button aria-label="Buscar" className="grid w-13 place-items-center bg-limao hover:bg-limao-fechado">
              <Icone nome="lupa" className="size-5" />
            </button>
          </Form>
        </div>
        <Image
          src="/n1/abertura.webp"
          alt="Hugo Souza, Léo Jardim e Fábio, goleiros do Time N1 Pro"
          width={931}
          height={950}
          preload
          sizes="(min-width: 64rem) 42vw, 92vw"
          className="mx-auto h-auto w-full max-w-160 max-lg:max-w-112"
        />
      </div>
      <div className="relative bg-limao text-tinta">
        <dl aria-label="N1 Goalkeeper em números" className="largura grid gap-x-8 gap-y-4 py-6 sm:grid-cols-3">
          {NUMEROS.map(([numero, nome]) => (
            <div key={nome} className="flex items-baseline gap-3">
              <dd className="titulo text-4xl">{numero}</dd>
              <dt className="font-bold">{nome}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Quem é a N1, marca dos produtos do catálogo. */
export function SobreAMarca() {
  return (
    <section id="marca" data-parte="inicio" aria-labelledby="titulo-marca" className="grid scroll-mt-22 items-center gap-x-14 gap-y-8 md:grid-cols-[4fr_7fr] lg:scroll-mt-26">
      <span className="relative block aspect-4/5 overflow-hidden bg-neblina">
        <Image src="/n1/marca.webp" alt="Goleiro do Time N1 Pro comemorando" fill sizes="(min-width: 48rem) 34vw, 92vw" className="object-cover object-top" />
      </span>
      <div className="flex max-w-2xl flex-col gap-5">
        <p className="etiqueta tracking-[0.2em] text-cinza">A marca</p>
        <h2 id="titulo-marca" className="titulo text-4xl sm:text-6xl">
          N1 Goalkeeper
        </h2>
        <div className="flex flex-col gap-4 text-lg leading-relaxed">
          <p>A N1 quer que goleiros e goleiras do mundo todo joguem com luva profissional, por um preço que dá para pagar.</p>
          <p>
            A palma usa látex alemão, para a bola grudar na mão. O dorso e as cintas cuidam do ajuste, do conforto e da proteção.
          </p>
        </div>
        <blockquote className="titulo border-l-6 border-limao pl-5 text-2xl leading-tight! sm:text-3xl">
          “A única maneira de chegar é desafiando a você mesmo.”
          <footer className="pt-3 font-sans text-sm font-normal normal-case not-italic text-cinza">N1 Goalkeeper</footer>
        </blockquote>
      </div>
    </section>
  );
}
