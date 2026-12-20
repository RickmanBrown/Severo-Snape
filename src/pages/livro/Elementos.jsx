import { useState } from "react";
import { niveis } from "../../data/livro/index.js";

// Anotação manuscrita do Príncipe na margem
export function Margem({ children, className = "" }) {
  if (!children) return null;
  return (
    <aside className={`margem ${className}`}>
      <span className="margem-tinta">{children}</span>
    </aside>
  );
}

// Texto impresso riscado com a correção escrita por cima
export function Riscado({ original, correcao }) {
  return (
    <div className="riscado-bloco">
      <span className="texto-riscado">{original}</span>
      <span className="correcao-mao">{correcao}</span>
    </div>
  );
}

// Selo carimbado em diagonal (CONFIDENCIAL, LETAL…)
export function Selo({ texto }) {
  if (!texto) return null;
  return (
    <div className="selo" aria-label={`Carimbo: ${texto}`}>
      <span>{texto}</span>
    </div>
  );
}

export function NivelBadge({ nivel }) {
  const info = niveis[nivel];
  if (!info) return null;
  return (
    <span className="nivel-badge" style={{ "--cor-nivel": info.cor }} title={info.texto}>
      <b>{info.sigla}</b>
      {info.nome}
    </span>
  );
}

// Frasco desenhado em SVG, preenchido com a cor final da poção
export function Frasco({ cor = "#888", tamanho = 64, pulsando = false }) {
  const id = `liq-${cor.replace("#", "")}`;
  return (
    <svg className={`frasco ${pulsando ? "pulsando" : ""}`} width={tamanho} height={tamanho * 1.3} viewBox="0 0 60 78" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={cor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={cor} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="22" y="2" width="16" height="6" rx="1.5" fill="#6b4a2b" />
      <path d="M24 8 h12 v14 c0 2 14 10 14 28 a20 20 0 0 1 -40 0 c0 -18 14 -26 14 -28 z" fill="rgba(255,255,255,0.18)" stroke="rgba(40,30,20,0.55)" strokeWidth="1.6" />
      <path d="M12 46 a18 18 0 0 0 36 0 c0 -2 -0.4 -4 -1 -6 h-34 c-0.6 2 -1 4 -1 6 z" fill={`url(#${id})`} />
      <ellipse cx="22" cy="44" rx="3" ry="8" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

// Botão que revela uma resposta escrita pelo Príncipe
export function Revelar({ pergunta, resposta }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className={`revelar ${aberto ? "aberto" : ""}`}>
      <button type="button" className="revelar-botao" onClick={() => setAberto((v) => !v)} aria-expanded={aberto}>
        <span className="revelar-icone">✦</span> {pergunta}
      </button>
      <p className="revelar-resposta" aria-hidden={!aberto}>{resposta}</p>
    </div>
  );
}
