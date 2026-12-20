import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { categoriasFeiticos, feiticos } from "../data/feiticos.js";

function Feiticos({ aoVoltar }) {
  const [categoria, setCategoria] = useState("todos");
  const [lancado, setLancado] = useState(null);
  const temporizador = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const lancar = (feitico) => {
    clearTimeout(temporizador.current);
    setLancado(feitico);
    temporizador.current = setTimeout(() => setLancado(null), 4200);
  };

  const lista = categoria === "todos" ? feiticos : feiticos.filter((f) => f.categoria === categoria);

  return (
    <section className="pagina-secao fade-in">
      <header className="pagina-cabecalho">
        <div className="book-badge">Capítulo IV</div>
        <h2>Sectumsempra e Feitiços Autorais</h2>
        <div className="divider" />
        <p className="instrucoes">
          Rabiscados nas margens, entre uma receita e outra. Toque num feitiço para pronunciá-lo — com cuidado.
        </p>
      </header>

      <div className="abas" role="tablist" aria-label="Tipos de feitiço">
        {categoriasFeiticos.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={categoria === c.id}
            className={`aba ${categoria === c.id ? "ativa" : ""}`}
            onClick={() => setCategoria(c.id)}
          >
            {c.nome}
          </button>
        ))}
      </div>

      <div className="feiticos-grid">
        {lista.map((f, i) => (
          <button
            key={f.nome}
            type="button"
            className={`feitico-card categoria-${f.categoria} perigo-nivel-${f.perigo}`}
            style={{ animationDelay: `${i * 0.05}s` }}
            onClick={() => lancar(f)}
          >
            <span className="feitico-tipo">{f.tipo}</span>
            <h3>{f.nome}</h3>
            <p>{f.efeito}</p>
            <span className="feitico-nota">{f.nota}</span>
          </button>
        ))}
      </div>

      {lancado && createPortal(
        <div className={`encantamento categoria-${lancado.categoria}`} key={lancado.nome} role="status" onClick={() => setLancado(null)}>
          {lancado.nome === "Sectumsempra" && <span className="corte" aria-hidden="true" />}
          <p className="encantamento-nome">{lancado.nome}</p>
          <p className="encantamento-nota">{lancado.nota}</p>
        </div>,
        document.body
      )}

      <button type="button" className="back-button" onClick={aoVoltar}>
        Voltar ao Sumário
      </button>
    </section>
  );
}

export default Feiticos;
