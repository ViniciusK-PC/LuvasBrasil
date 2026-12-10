import type { CSSProperties } from "react";

type Props = {
  cor1: string;
  cor2: string;
  className?: string;
  titulo?: string;
  /** O par (palma atrás, dorso na frente), como nas fotos de produto, ou só uma das mãos. */
  vista?: "par" | "dorso" | "palma";
};

/** O quanto a cor é viva: zero para preto, branco e cinza. */
function vivacidade(cor: string) {
  const canais = [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
  return Math.max(...canais) - Math.min(...canais);
}

const cores = (c1: string, c2: string) => ({ "--c1": c1, "--c2": c2 }) as CSSProperties;

/** Luva ilustrada nas cores do produto. Aparece enquanto ele não tem foto. */
export function Luva({ cor1, cor2, className, titulo, vista = "par" }: Props) {
  // Como nas luvas de verdade, a palma leva a cor mais neutra das duas.
  const palma = vivacidade(cor1) <= vivacidade(cor2) ? cores(cor1, cor2) : cores(cor2, cor1);
  return (
    <svg
      viewBox={vista === "par" ? "-50 18 476 460" : "0 0 300 445"}
      className={className}
      style={vista === "palma" ? palma : cores(cor1, cor2)}
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      {vista === "par" ? (
        <>
          <use href="#luva-palma" x="2" y="8" width="300" height="445" transform="rotate(-8 150 430)" style={palma} />
          <use href="#luva-dorso" x="104" y="8" width="300" height="445" transform="rotate(8 259 430)" />
        </>
      ) : (
        <use href={`#luva-${vista}`} width="300" height="445" />
      )}
    </svg>
  );
}
