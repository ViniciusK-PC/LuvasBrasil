import { LOJA } from "@/lib/loja";
import { TRACOS } from "./marca-tracos";

const QUADRO = "0 0 684 120";

/**
 * Desenho da logo, escrito uma vez por página: a luva com o losango da bandeira do Brasil na palma e as três faixas da
 * bandeira do Rio Grande do Sul no punho. As cores vêm do tema, em `globals.css`.
 */
export function DesenhoDaMarca() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <symbol id="logo" viewBox={QUADRO}>
        <g fill="currentColor">
          <path d={TRACOS.luva} />
          <path d={TRACOS.nome} transform="translate(116 60)" />
        </g>
        <g className="fill-limao">
          <path d={TRACOS.losango} />
          <path d={TRACOS.barra} />
        </g>
        <path d={TRACOS.estado} transform="translate(123 106.5)" className="fill-tinta" />
      </symbol>
    </svg>
  );
}

/** Logo da loja. Fica da cor do texto em volta. */
export function Marca({ className = "h-9" }: { className?: string }) {
  return (
    <svg viewBox={QUADRO} role="img" aria-label={LOJA.nome} className={`aspect-684/120 shrink-0 ${className}`}>
      <use href="#logo" />
    </svg>
  );
}
