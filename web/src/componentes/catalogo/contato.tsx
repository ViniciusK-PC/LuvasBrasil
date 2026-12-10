import Image from "next/image";

const CONTATOS: [rotulo: string, valor: string, href?: string][] = [
  ["WhatsApp", "(21) 99294-5955", "https://wa.me/5521992945955"],
  ["Instagram", "@n1glovesbrasil", "https://www.instagram.com/n1glovesbrasil"],
  ["Facebook", "n1glovesbrasil", "https://www.facebook.com/n1glovesbrasil"],
  ["E-mail", "contato@n1glovesbrasil.com.br", "mailto:contato@n1glovesbrasil.com.br"],
  ["Site", "www.n1glovesbrasil.com.br", "https://www.n1glovesbrasil.com.br"],
  ["Portal do atacado", "atacado.n1glovesbrasil.com.br", "https://atacado.n1glovesbrasil.com.br"],
  ["Endereço", "Avenida Rio Branco, 257, Centro, Rio de Janeiro, RJ"],
];

/** Contatos da N1, que fecham o catálogo dela. */
export function ContatoDaN1() {
  return (
    <section id="contato" data-parte="contato" aria-labelledby="titulo-contato" className="grid scroll-mt-22 items-center gap-x-14 gap-y-8 border border-risco p-6 sm:p-10 lg:scroll-mt-26 lg:grid-cols-[4fr_7fr]">
      <div className="flex flex-col gap-6">
        <Image src="/n1/logo.png" alt="" width={1120} height={576} className="h-auto w-52" />
        <div>
          <h2 id="titulo-contato" className="titulo text-3xl sm:text-4xl">
            Contato da N1
          </h2>
          <p className="pt-2 text-cinza">A fabricante dos produtos deste catálogo.</p>
        </div>
      </div>
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {CONTATOS.map(([rotulo, valor, href]) => (
          <div key={rotulo} className="border-b border-risco py-3">
            <dt className="text-sm text-cinza">{rotulo}</dt>
            <dd className="pt-0.5 font-bold break-words">
              {href ? (
                <a href={href} target="_blank" rel="noopener" className="hover:underline">
                  {valor}
                </a>
              ) : (
                valor
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-cinza lg:col-span-2">N1 Goalkeeper Brasil, catálogo 2026. Imagens meramente ilustrativas.</p>
    </section>
  );
}
