/** Desenho da luva, escrito uma vez por página. Cada `Luva` só aponta para ele e escolhe as cores. */

type Dedo = { x: number; giro: number; comprimento: number; largura: number };

const DEDOS: Dedo[] = [
  { x: 99, giro: -14, comprimento: 152, largura: 46 },
  { x: 139, giro: -4.5, comprimento: 180, largura: 47 },
  { x: 180, giro: 5, comprimento: 168, largura: 46 },
  { x: 216, giro: 15, comprimento: 128, largura: 42 },
];
const POLEGAR = { x: 112, y: 290, giro: -50, comprimento: 126, largura: 48 };

const CORPO =
  "M78 216 C78 198 90 189 108 189 L208 189 C228 189 238 199 238 217 L227 290 C225 306 217 315 204 315 L112 315 C98 315 90 306 88 290 Z";
const PUNHO = "M95 306 L211 306 L207 408 C207 416 202 420 195 420 L111 420 C104 420 99 416 99 408 Z";
const CINTA = "M86 322 L218 322 L216 376 L90 376 Z";

function Dedo({ x, y = 222, giro, comprimento, largura, dorso }: Dedo & { y?: number; dorso: boolean }) {
  const meio = largura / 2;
  const forma = { x: -meio, y: -comprimento, width: largura, height: comprimento + 26, rx: meio };
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <rect {...forma} className="luva-base" />
      <rect {...forma} fill="url(#luva-volume)" />
      <rect {...forma} height={largura} fill="url(#luva-ponta)" />
      {dorso ? <Frisos comprimento={comprimento} meio={meio} /> : <Dobras comprimento={comprimento} meio={meio} />}
      <rect
        x={-meio + 3.5}
        y={-comprimento + 3.5}
        width={largura - 7}
        height={comprimento}
        rx={meio - 3.5}
        fill="none"
        stroke="#fff"
        strokeOpacity=".16"
        strokeDasharray="3 2.4"
      />
      <rect {...forma} fill="none" stroke="#000" strokeOpacity=".45" strokeWidth="1.2" />
    </g>
  );
}

/** Frisos de borracha no dorso. */
function Frisos({ comprimento, meio }: { comprimento: number; meio: number }) {
  const m = meio - 10;
  return Array.from({ length: Math.floor((comprimento - 48) / 19) }, (_, i) => {
    const y = -comprimento + 25 + i * 19;
    return (
      <path
        key={i}
        d={`M${-m} ${y} L0 ${y + 8} L${m} ${y} V${y + 8} L0 ${y + 16} L${-m} ${y + 8} Z`}
        className="luva-detalhe"
        fillOpacity={1 - i * 0.09}
      />
    );
  });
}

/** Dobras do látex na palma. */
function Dobras({ comprimento, meio }: { comprimento: number; meio: number }) {
  return [0.36, 0.64].map((altura) => {
    const y = Math.round(-comprimento * (1 - altura));
    const curva = `q${meio - 4} 6 ${meio * 2 - 8} 0`;
    return (
      <g key={altura} fill="none">
        <path d={`M${-meio + 4} ${y} ${curva}`} stroke="#000" strokeOpacity=".3" strokeWidth="1.6" />
        <path d={`M${-meio + 4} ${y + 2} ${curva}`} stroke="#fff" strokeOpacity=".14" strokeWidth="1.2" />
      </g>
    );
  });
}

function Mao({ dorso }: { dorso: boolean }) {
  return (
    <>
      <Dedo {...POLEGAR} dorso={dorso} />
      {DEDOS.map((d) => (
        <Dedo key={d.x} {...d} dorso={dorso} />
      ))}
      <path d={PUNHO} className="luva-base" />
      <path d={PUNHO} fill="url(#luva-volume)" />
      <path d="M100 384 H206 M101 392 H206 M101 400 H205" stroke="#000" strokeOpacity=".28" />
      <rect x="141" y="412" width="24" height="26" rx="2" className="luva-detalhe" />
      <rect x="141" y="412" width="24" height="26" rx="2" fill="url(#luva-volume)" />
      <path d={CORPO} className="luva-base" />
      <path d={CORPO} fill="url(#luva-corpo)" />
      {[
        [119, 196],
        [159, 193],
        [198, 197],
      ].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="5" ry="14" fill="#000" fillOpacity=".26" />
      ))}
    </>
  );
}

/** O símbolo da loja: a área vista de cima. */
function Simbolo({ transform }: { transform: string }) {
  return (
    <path
      transform={transform}
      d="M-13 11 V-12 H13 V11 M-6.5 11 V-1 H6.5 V11 M-16 11 H16"
      fill="none"
      strokeWidth="4"
      className="luva-linha"
    />
  );
}

function Contorno() {
  return <path d={CORPO} fill="none" stroke="#000" strokeOpacity=".4" strokeWidth="1.2" />;
}

export function DesenhoDaLuva() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="luva-volume">
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset=".2" stopColor="#000" stopOpacity=".1" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".26" />
          <stop offset=".62" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".46" />
        </linearGradient>
        <linearGradient id="luva-ponta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".3" />
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="luva-corpo" x1="0" y1="0" x2="1" y2=".35">
          <stop offset="0" stopColor="#000" stopOpacity=".34" />
          <stop offset=".32" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".42" />
        </linearGradient>
        <radialGradient id="luva-brilho">
          <stop offset="0" stopColor="#fff" stopOpacity=".26" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <symbol id="luva-dorso" viewBox="0 0 300 445" style={{ overflow: "visible" }}>
        <Mao dorso />
        <path d="M92 222 L158 204 L224 222 L222 236 L158 218 L94 236 Z" className="luva-detalhe" />
        <path d="M96 244 L158 226 L220 244 L218.5 254 L158 237 L97.5 254 Z" className="luva-detalhe" fillOpacity=".6" />
        <circle cx="158" cy="272" r="33" className="luva-base" />
        <circle cx="158" cy="272" r="33" fillOpacity=".22" />
        <circle cx="158" cy="272" r="30" fill="none" strokeWidth="4" className="luva-linha" />
        <Simbolo transform="translate(158 273) scale(1.05)" />
        <Contorno />
        <path d={CINTA} className="luva-detalhe" />
        <path d={CINTA} fill="url(#luva-volume)" />
        <path d="M90 327 H214 M92 371 H213" stroke="#fff" strokeOpacity=".28" strokeDasharray="3 2.4" />
        <path d="M140 329 H213 L211.5 369 H140 Z" className="luva-base" />
        <path d="M140 329 H213 L211.5 369 H140 Z" fill="url(#luva-corpo)" />
        <Simbolo transform="translate(176 350) scale(.82)" />
      </symbol>

      <symbol id="luva-palma" viewBox="0 0 300 445" style={{ overflow: "visible" }}>
        <Mao dorso={false} />
        <ellipse cx="150" cy="238" rx="58" ry="38" fill="url(#luva-brilho)" />
        <path d="M100 262 C116 244 142 250 146 284 M96 214 H228" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.6" />
        <Contorno />
        <Simbolo transform="translate(176 290) scale(.62)" />
        <path d={CINTA} className="luva-base" />
        <path d={CINTA} fill="url(#luva-volume)" />
        <path d={CINTA} fillOpacity=".16" />
        <path d="M90 327 H214 M92 371 H213" stroke="#fff" strokeOpacity=".25" strokeDasharray="3 2.4" />
        <path d="M90 344 H216 V354 H91 Z" className="luva-detalhe" />
      </symbol>
    </svg>
  );
}
