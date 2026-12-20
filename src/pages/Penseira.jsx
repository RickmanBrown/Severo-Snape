import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { citacoesPenseira, memorias } from "../data/penseira.js";

function Penseira({ aoVoltar }) {
  const [aberta, setAberta] = useState(null);
  const [citacao, setCitacao] = useState(0);
  const memoria = aberta === null ? null : memorias[aberta];

  useEffect(() => {
    const id = setInterval(() => setCitacao((c) => (c + 1) % citacoesPenseira.length), 6000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (aberta === null) return undefined;
    const aoTeclar = (e) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "ArrowRight") setAberta((a) => (a + 1) % memorias.length);
      if (e.key === "ArrowLeft") setAberta((a) => (a - 1 + memorias.length) % memorias.length);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberta]);

  return (
    <section className="pagina-secao penseira fade-in">
      <header className="pagina-cabecalho">
        <div className="book-badge">Capítulo V</div>
        <h2>A Penseira: Memórias do Diretor</h2>
        <div className="divider" />
        <p className="instrucoes">Cada frasco guarda uma lembrança da longa história das poções. Escolha uma e mergulhe.</p>
      </header>

      <div className="bacia" aria-hidden={memoria !== null}>
        <div className="bacia-agua">
          <span className="redemoinho r1" />
          <span className="redemoinho r2" />
          <span className="redemoinho r3" />
        </div>
        <p className="bacia-citacao" key={citacao}>
          {citacoesPenseira[citacao]}
        </p>
      </div>

      <ol className="frascos" aria-label="Memórias">
        {memorias.map((m, i) => (
          <li key={m.titulo}>
            <button
              type="button"
              className={`frasco-memoria ${m.especial ? "especial" : ""}`}
              style={{ "--cor-memoria": m.cor, animationDelay: `${i * 0.06}s` }}
              onClick={() => setAberta(i)}
            >
              <span className="frasco-vidro">
                <span className="frasco-fio" />
              </span>
              <span className="frasco-epoca">{m.epoca}</span>
              <span className="frasco-titulo">{m.titulo}</span>
            </button>
          </li>
        ))}
      </ol>

      {memoria && createPortal(
        <div className="memoria-overlay" onClick={() => setAberta(null)}>
          <article
            className={`memoria ${memoria.especial ? "especial" : ""}`}
            style={{ "--cor-memoria": memoria.cor }}
            onClick={(e) => e.stopPropagation()}
            key={memoria.titulo}
            aria-live="polite"
          >
            {memoria.especial && <span className="corca" aria-hidden="true">🦌</span>}
            <span className="memoria-epoca">{memoria.epoca}</span>
            <h3>{memoria.titulo}</h3>
            <p>{memoria.texto}</p>
            <div className="memoria-nav">
              <button type="button" onClick={() => setAberta((aberta - 1 + memorias.length) % memorias.length)}>
                ← Anterior
              </button>
              <button type="button" onClick={() => setAberta(null)}>
                Emergir
              </button>
              <button type="button" onClick={() => setAberta((aberta + 1) % memorias.length)}>
                Próxima →
              </button>
            </div>
          </article>
        </div>,
        document.body
      )}

      <button type="button" className="back-button" onClick={aoVoltar}>
        Voltar ao Sumário
      </button>
    </section>
  );
}

export default Penseira;
