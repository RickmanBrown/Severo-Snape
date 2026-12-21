// Desenho de cada ingrediente, pintado com a cor dele
const FORMAS = {
  frasco: (c) => (
    <>
      <path d="M16 8 h8 v7 l7 13 a5 5 0 0 1 -4.5 7 h-13 a5 5 0 0 1 -4.5 -7 l7 -13 z" fill="rgba(255,255,255,0.12)" stroke="rgba(226,232,240,0.6)" strokeWidth="1.4" />
      <path d="M12.5 23 h15 l3 6 a4 4 0 0 1 -4 5 h-13 a4 4 0 0 1 -4 -5 z" fill={c} />
      <rect x="15" y="4" width="10" height="5" rx="1.5" fill="#7a5636" />
    </>
  ),
  folha: (c) => (
    <>
      <path d="M8 33 C6 16 18 6 34 6 C35 22 25 34 8 33 z" fill={c} />
      <path d="M6 36 L28 12 M15 26 v-8 M15 26 h9 M21 20 v-7 M21 20 h7" stroke="rgba(5,7,10,0.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </>
  ),
  raiz: (c) => (
    <path d="M20 4 C24 12 17 15 21 21 C24 26 31 27 33 35 M21 21 C17 26 11 26 7 34 M20 22 C21 28 19 31 20 37" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />
  ),
  semente: (c) => (
    <>
      <ellipse cx="14" cy="15" rx="6" ry="8.5" fill={c} transform="rotate(-24 14 15)" />
      <ellipse cx="27" cy="18" rx="6" ry="8.5" fill={c} transform="rotate(20 27 18)" />
      <ellipse cx="19" cy="30" rx="6" ry="7.5" fill={c} transform="rotate(70 19 30)" />
      <path d="M12 11 l1 4 M27 13 l-1 4 M16 28 l4 0" stroke="rgba(255,255,255,0.45)" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  flor: (c) => (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="20" cy="11" rx="5.5" ry="8.5" fill={c} transform={`rotate(${a} 20 20)`} stroke="rgba(5,7,10,0.25)" />
      ))}
      <circle cx="20" cy="20" r="4" fill="#e6bd4a" />
    </>
  ),
  presa: (c) => (
    <>
      <path d="M8 6 C16 8 18 22 15 35 C9 26 5 16 8 6 z" fill={c} />
      <path d="M23 6 C32 9 34 22 30 34 C24 26 21 16 23 6 z" fill={c} />
    </>
  ),
  lesma: (c) => (
    <>
      <path d="M4 32 C8 20 16 16 23 22 C26 24 27 14 32 14 C38 15 36 24 33 32 z" fill={c} />
      <path d="M31 15 l-2 -7 M34 15 l3 -6" stroke={c} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  gota: (c) => <path d="M20 4 C26 15 31 20 31 26 a11 11 0 0 1 -22 0 C9 20 14 15 20 4 z" fill={c} />,
  po: (c) => (
    <>
      <path d="M4 32 C11 30 14 15 20 14 C26 15 29 30 36 32 z" fill={c} stroke="rgba(226,232,240,0.35)" />
      <circle cx="12" cy="13" r="1.5" fill={c} />
      <circle cx="27" cy="9" r="1.5" fill={c} />
      <circle cx="20" cy="7" r="1.2" fill={c} />
    </>
  ),
  pedra: (c) => (
    <>
      <path d="M8 27 L11 13 L23 7 L33 16 L31 30 L18 35 z" fill={c} />
      <path d="M11 13 L21 19 L33 16 M21 19 L18 35" stroke="rgba(5,7,10,0.35)" strokeWidth="1.4" fill="none" />
    </>
  ),
};

export function DesenhoIngrediente({ item, ...resto }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...resto}>
      {FORMAS[item.forma](item.cor)}
    </svg>
  );
}

const BOLHAS = [
  { x: 92, r: 6, d: 0 }, { x: 128, r: 9, d: 0.7 }, { x: 160, r: 5, d: 0.3 },
  { x: 188, r: 8, d: 1.1 }, { x: 222, r: 6, d: 0.5 }, { x: 144, r: 4, d: 1.4 },
];
const CHAMAS = [104, 132, 160, 188, 216];
const FAISCAS = [[70, 60], [110, 30], [160, 18], [214, 34], [250, 66], [138, 66], [190, 60]];

export function DesenhoCaldeirao({ estado, caindo, brilho }) {
  const { cor, fogo, fase, evento } = estado;
  const explodiu = fase === "explodiu";
  const ativo = cor && !explodiu;

  return (
    <svg className={`caldeirao-svg fogo-${fogo} ${explodiu ? "explodiu" : ""}`} viewBox="0 0 320 300" aria-hidden="true">
      <defs>
        <radialGradient id="ferro" cx="35%" cy="25%" r="85%">
          <stop offset="0%" stopColor="#4a5262" />
          <stop offset="45%" stopColor="#232935" />
          <stop offset="100%" stopColor="#0b0e14" />
        </radialGradient>
        <linearGradient id="chama" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1f9d55" />
          <stop offset="55%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#d9ffe6" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="284" rx="118" ry="10" fill="rgba(0,0,0,0.55)" />

      {ativo && (
        <g>
          {[118, 160, 202].map((x, i) => (
            <path key={x} className="vapor-fio" style={{ animationDelay: `${i * -1.3}s` }} stroke={cor} d={`M${x} 92 c-14 -16 14 -26 0 -44 c-10 -14 8 -20 2 -32`} />
          ))}
        </g>
      )}

      <ellipse cx="160" cy="110" rx="114" ry="28" fill="#07090d" stroke="#3a4252" strokeWidth="3" />
      {ativo && (
        <g>
          <ellipse className="liquido" cx="160" cy="114" rx="102" ry="21" fill={cor} />
          <ellipse cx="136" cy="107" rx="46" ry="5" fill="rgba(255,255,255,0.2)" />
          {brilho && <path className="fios-prata" d="M82 116 c30 -14 50 12 80 0 s50 -10 76 0 M110 124 c30 -8 60 8 100 -2" />}
          {BOLHAS.slice(0, fogo * 2).map((b) => (
            <circle key={b.x} className="bolha" cx={b.x} cy="112" r={b.r} style={{ animationDelay: `${b.d}s` }} />
          ))}
        </g>
      )}

      {ativo && (
        <g key={evento.tipo === "mexer" ? `m${evento.n}` : "colher"} className={evento.tipo === "mexer" ? `colher ${evento.sentido}` : "colher"}>
          <ellipse cx="196" cy="114" rx="13" ry="4" fill="rgba(255,255,255,0.22)" />
          <path d="M196 114 L238 14" stroke="#8a6238" strokeWidth="7" strokeLinecap="round" />
          <path d="M197 110 L237 16" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {caindo && (
        <g key={`q${evento.n}`} className="queda">
          <DesenhoIngrediente item={caindo} x="126" y="66" width="46" height="46" />
        </g>
      )}

      <path d="M92 252 l-12 32 M228 252 l12 32" stroke="#171c26" strokeWidth="13" strokeLinecap="round" />
      <path d="M40 146 a15 15 0 1 0 2 28 M280 146 a15 15 0 1 1 -2 28" fill="none" stroke="#3a4252" strokeWidth="6" />
      <path d="M46 110 A114 28 0 0 0 274 110 C292 170 268 262 160 266 C52 262 28 170 46 110 z" fill="url(#ferro)" />
      <path d="M46 110 A114 28 0 0 0 274 110" fill="none" stroke="#566074" strokeWidth="7" strokeLinecap="round" />
      <path d="M160 170 c-22 14 22 24 0 38 c-16 10 4 18 14 14" fill="none" stroke="rgba(74,222,128,0.4)" strokeWidth="4" strokeLinecap="round" />
      {explodiu && <path className="rachadura" d="M150 138 l-16 28 l20 14 l-22 34 l12 18 M154 180 l34 16 l-6 26" />}

      <g className="chamas">
        {CHAMAS.map((x, i) => (
          <path key={x} className="chama" style={{ animationDelay: `${i * -0.17}s` }} fill="url(#chama)" d={`M${x - 14} 288 C${x - 20} 268 ${x - 2} 264 ${x} 240 C${x + 4} 262 ${x + 20} 268 ${x + 14} 288 z`} />
        ))}
      </g>

      {evento.tipo === "varinha" && <path key={`v${evento.n}`} className="corte-varinha" d="M60 84 L262 26" />}
      {fase === "pronta" && (
        <g className="faiscas">
          {FAISCAS.map(([x, y], i) => (
            <path key={x} style={{ animationDelay: `${i * 0.22}s` }} d={`M${x} ${y - 9} l2.5 6.5 l6.5 2.5 l-6.5 2.5 l-2.5 6.5 l-2.5 -6.5 l-6.5 -2.5 l6.5 -2.5 z`} />
          ))}
        </g>
      )}
    </svg>
  );
}
