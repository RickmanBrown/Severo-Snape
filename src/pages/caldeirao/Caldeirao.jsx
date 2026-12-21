import { useState } from "react";
import { pocoes } from "../../data/caldeirao.js";
import { Frasco } from "../livro/Elementos.jsx";
import Bancada from "./Bancada.jsx";
import { lerNotas, NOTAS } from "./motor.js";
import "./Caldeirao.css";

function Caldeirao({ aoVoltar }) {
  const [escolhida, setEscolhida] = useState(null);
  const [notas, setNotas] = useState(lerNotas);

  const sair = () => {
    setNotas(lerNotas());
    setEscolhida(null);
  };

  if (escolhida) {
    return (
      <section className="pagina-secao pagina-bancada">
        <Bancada pocaoId={escolhida} aoSair={sair} />
      </section>
    );
  }

  return (
    <section className="pagina-secao fade-in">
      <header className="pagina-cabecalho">
        <div className="book-badge">Capítulo VI</div>
        <h2>O Caldeirão: aula prática</h2>
        <div className="divider" />
        <p className="instrucoes">
          Escolha uma poção e siga os passos com os ingredientes da prateleira. Cada erro custa uma chance. Quando elas acabam, o caldeirão explode.
        </p>
      </header>

      <ul className="cardapio-pocoes">
        {pocoes.map((p, i) => {
          const nota = NOTAS[notas[p.id]];
          return (
            <li key={p.id}>
              <button
                type="button"
                className={`pocao-cartao ${p.dificuldade === "Especial" ? "especial" : ""}`}
                style={{ animationDelay: `${i * 0.07}s` }}
                onClick={() => setEscolhida(p.id)}
              >
                <Frasco cor={p.cor} tamanho={58} />
                <span className="pocao-info">
                  <span className="pocao-dificuldade">{p.dificuldade}</span>
                  <strong>{p.nome}</strong>
                  <span className="pocao-resumo">{p.resumo}</span>
                  <span className="pocao-dados">{p.passos.length} passos, {p.chances} chances</span>
                  {nota && <span className="pocao-nota">Melhor nota: {nota.nome}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <button type="button" className="back-button" onClick={aoVoltar}>
        Voltar ao Sumário
      </button>
    </section>
  );
}

export default Caldeirao;
