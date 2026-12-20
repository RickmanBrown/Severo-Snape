import { estoque, rotuloPerigo } from "../../data/estoque.js";
import { niveis } from "../../data/livro/index.js";
import { Margem, Riscado, Revelar } from "./Elementos.jsx";

function ItemLista({ item }) {
  if (Array.isArray(item)) {
    return (
      <li>
        <strong>{item[0]}:</strong> {item[1]}
      </li>
    );
  }
  return <li>{item}</li>;
}

function Catalogo({ grupo }) {
  const itens = estoque[grupo] || [];
  return (
    <div className="catalogo">
      {itens.map((item) => (
        <div key={item.nome} className="catalogo-item">
          <h4>
            {item.nome}
            {item.perigo > 0 && (
              <span className={`perigo perigo-${item.perigo}`} title={rotuloPerigo[item.perigo]}>
                {"☠".repeat(item.perigo)}
              </span>
            )}
          </h4>
          <p>{item.texto}</p>
          {item.nota && <span className="nota-curta">{item.nota}</span>}
        </div>
      ))}
    </div>
  );
}

function Classificacao() {
  const ordem = ["I", "E", "H", "K", "R", "D"];
  return (
    <div className="classificacao">
      {ordem.map((sigla) => {
        const n = niveis[sigla];
        return (
          <div key={sigla} className={`nivel-cartao ${n.censurado ? "censurado" : ""}`} style={{ "--cor-nivel": n.cor }}>
            <span className="nivel-sigla">{n.sigla}</span>
            <div>
              <h4>{n.nome}</h4>
              <p>{n.censurado ? <span className="tarja">{n.texto}</span> : n.texto}</p>
              {n.censurado && <span className="nota-curta">Eu conheço a receita verdadeira. Procure no Capítulo XI.</span>}
              {n.nota && <span className="nota-curta">{n.nota}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Elementos() {
  return (
    <div className="elementos-diagrama" aria-label="Os quatro elementos">
      <span className="el fogo">🜂 Fogo</span>
      <span className="el ar">🜁 Ar</span>
      <span className="el agua">🜄 Água</span>
      <span className="el terra">🜃 Terra</span>
      <span className="el centro">☉</span>
    </div>
  );
}

export function NotasDoPrincipe({ itens }) {
  if (!itens?.length) return null;
  return (
    <section className="notas-principe">
      <h3 className="titulo-manuscrito">Anotações do Príncipe Mestiço</h3>
      <div className="notas-grade">
        {itens.map(([titulo, texto]) => (
          <div key={titulo} className="nota-cartao">
            <h4>{titulo}</h4>
            <p>{texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Blocos({ blocos }) {
  return blocos.map((b, i) => {
    switch (b.t) {
      case "p":
        return <p key={i} className="paragrafo">{b.x}</p>;
      case "h":
        return <h3 key={i} className="subtitulo-secao">{b.x}</h3>;
      case "lista":
        return (
          <ul key={i} className="lista-definicoes">
            {b.itens.map((it, j) => <ItemLista key={j} item={it} />)}
          </ul>
        );
      case "num":
        return (
          <ol key={i} className="lista-numerada">
            {b.itens.map((it, j) => <ItemLista key={j} item={it} />)}
          </ol>
        );
      case "citacao":
        return (
          <blockquote key={i} className="citacao-livro">
            <p>“{b.x}”</p>
            {b.autor && <cite>— {b.autor}</cite>}
          </blockquote>
        );
      case "margem":
        return <Margem key={i}>{b.x}</Margem>;
      case "aviso":
        return <p key={i} className="aviso"><span aria-hidden="true">⚠</span> {b.x}</p>;
      case "riscado":
        return <Riscado key={i} original={b.original} correcao={b.correcao} />;
      case "tabela":
        return (
          <div key={i} className="tabela-wrap">
            <table className="tabela-livro">
              <thead>
                <tr>{b.cab.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {b.linhas.map((linha, j) => (
                  <tr key={j}>{linha.map((cel, k) => <td key={k}>{cel}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "notas":
        return <NotasDoPrincipe key={i} itens={b.itens} />;
      case "catalogo":
        return <Catalogo key={i} grupo={b.grupo} />;
      case "classificacao":
        return <Classificacao key={i} />;
      case "elementos":
        return <Elementos key={i} />;
      case "interacao":
        return <Revelar key={i} pergunta={b.pergunta} resposta={b.resposta} />;
      case "leis":
        return (
          <div key={i} className="leis">
            {b.itens.map(([titulo, texto, nota]) => (
              <div key={titulo} className="lei">
                <h4>{titulo}</h4>
                <p>{texto}</p>
                <span className="giz-vermelho">{nota}</span>
              </div>
            ))}
          </div>
        );
      case "destaque":
        return (
          <div key={i} className="destaques">
            {b.itens.map(([numero, legenda]) => (
              <div key={numero} className="destaque">
                <strong>{numero}</strong>
                <span>{legenda}</span>
              </div>
            ))}
          </div>
        );
      case "pilares":
        return (
          <div key={i} className="pilares">
            {b.itens.map(([simbolo, titulo, texto]) => (
              <div key={titulo} className="pilar">
                <span className="pilar-simbolo">{simbolo}</span>
                <h4>{titulo}</h4>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  });
}
