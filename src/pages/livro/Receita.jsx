import { useState } from "react";
import { Frasco, Margem, NivelBadge, Revelar, Riscado, Selo } from "./Elementos.jsx";
import { NotasDoPrincipe } from "./Blocos.jsx";

function Efeito({ tipo }) {
  if (!tipo) return null;
  const quantidade = { faiscas: 14, vapor: 6, espiral: 5, nevoa: 3, gelo: 0, brilho: 0, pulso: 0, chamas: 8, esquecer: 0 }[tipo] ?? 0;
  return (
    <div className={`efeito efeito-${tipo}`} aria-hidden="true">
      {Array.from({ length: quantidade }, (_, i) => (
        <span key={i} style={{ "--i": i }} />
      ))}
    </div>
  );
}

function Ingredientes({ itens }) {
  const [marcados, setMarcados] = useState(() => new Set());
  const alternar = (i) =>
    setMarcados((atual) => {
      const novo = new Set(atual);
      if (novo.has(i)) novo.delete(i);
      else novo.add(i);
      return novo;
    });

  return (
    <section className="ingredientes">
      <h3 className="titulo-secao-receita">Ingredientes</h3>
      <ul>
        {itens.map((ing, i) => (
          <li key={i} className={marcados.has(i) ? "separado" : ""}>
            <label>
              <input type="checkbox" checked={marcados.has(i)} onChange={() => alternar(i)} />
              <span className={ing.riscado ? "texto-riscado" : ""}>{ing.i}</span>
            </label>
            {ing.n && <span className={ing.riscado ? "correcao-mao" : "nota-curta"}>{ing.n}</span>}
          </li>
        ))}
      </ul>
      <p className="dica-interacao">Marque o que já separou na bancada.</p>
    </section>
  );
}

function numerarPassos(passos) {
  const numeros = [];
  passos.reduce((contagem, p) => {
    const ehFase = typeof p === "object" && p.fase;
    numeros.push(ehFase ? null : contagem + 1);
    return ehFase ? contagem : contagem + 1;
  }, 0);
  return numeros;
}

function Passos({ passos }) {
  const numeros = numerarPassos(passos);
  return (
    <section className="passos">
      <h3 className="titulo-secao-receita">Modo de preparo</h3>
      <ol>
        {passos.map((p, i) => {
          if (typeof p === "object" && p.fase) {
            return <li key={i} className="fase">{p.fase}</li>;
          }
          const passo = typeof p === "string" ? { x: p } : p;
          return (
            <li key={i} className="passo" data-numero={numeros[i]}>
              {passo.correcao ? (
                <>
                  <span className="texto-riscado">{passo.x}</span>
                  {passo.riscado && <span className="texto-riscado aviso-riscado">{passo.riscado}</span>}
                  <span className="correcao-mao">{passo.correcao}</span>
                </>
              ) : (
                <span>{passo.x}</span>
              )}
              {passo.n && <span className="nota-curta">{passo.n}</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Calculadora() {
  const [anos, setAnos] = useState(17);
  const [antiga, setAntiga] = useState(false);
  const fator = antiga ? 1.6 : 1.4;
  const volume = Math.round(anos * fator * 10) / 10;
  const perigo = volume > 115;
  return (
    <div className={`calculadora ${perigo ? "perigo" : ""}`}>
      <div className="formula">V = A × {fator.toLocaleString("pt-BR")}</div>
      <label>
        Anos a envelhecer
        <input type="range" min="1" max="90" value={anos} onChange={(e) => setAnos(Number(e.target.value))} />
        <b>{anos} anos</b>
      </label>
      <label className="check">
        <input type="checkbox" checked={antiga} onChange={(e) => setAntiga(e.target.checked)} /> Bruxo de linhagem antiga (1,6 ml/ano)
      </label>
      <p className="resultado">
        Dose: <strong>{volume.toLocaleString("pt-BR")} ml</strong>
      </p>
      <p className="correcao-mao">
        {perigo ? "Acima de 115 ml. Degeneração irreversível — nem o antídoto o salvará." : "Se não sabe aritmética básica, saia do meu laboratório."}
      </p>
    </div>
  );
}

function Cargas({ total }) {
  const [usadas, setUsadas] = useState(0);
  return (
    <div className="cargas">
      <span>Inalações do frasco</span>
      <div className="cargas-pontos">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < usadas ? "apagada" : i >= 7 ? "fraca" : ""} />
        ))}
      </div>
      <button type="button" className="btn-pequeno" onClick={() => setUsadas((u) => (u >= total ? 0 : u + 1))}>
        {usadas >= total ? "Refazer o estoque" : "Abrir o frasco"}
      </button>
      {usadas >= 7 && <span className="correcao-mao">Depois da sétima abertura, só dor de cabeça.</span>}
    </div>
  );
}

export default function Receita({ secao }) {
  const descricao = Array.isArray(secao.descricao) ? secao.descricao : [secao.descricao];
  const ehEsquecimento = secao.efeito === "esquecer";

  return (
    <article className={`receita ${secao.tema ? `tema-${secao.tema}` : ""}`}>
      <header className="receita-cabecalho">
        <Efeito tipo={secao.efeito} />
        <div className="receita-meta">
          <NivelBadge nivel={secao.nivel} />
          {secao.via && <span className="via-chip">Via: {secao.via}</span>}
        </div>
        <h2 className={`receita-titulo ${secao.efeito === "brilho" ? "brilhante" : ""}`}>{secao.titulo}</h2>
        {secao.subtitulo && <p className="receita-subtitulo">{secao.subtitulo}</p>}
        <Selo texto={secao.selo} />
      </header>

      <div className="receita-intro">
        <div className={ehEsquecimento ? "texto-esquecido" : ""}>
          {descricao.map((d, i) => (
            <p key={i} className="paragrafo">{d}</p>
          ))}
        </div>
        {secao.riscado && <Riscado original={secao.riscado.original} correcao={secao.riscado.correcao} />}
        <Margem>{secao.margem}</Margem>
      </div>

      {secao.ficha && (
        <dl className="ficha">
          {secao.ficha.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      )}

      {secao.comparacao && (
        <div className="tabela-wrap">
          <table className="tabela-livro">
            <thead>
              <tr>{secao.comparacao.cab.map((c, i) => <th key={i}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {secao.comparacao.linhas.map((l, i) => (
                <tr key={i}>{l.map((c, j) => (j === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {secao.calculadora && <Calculadora />}

      {(secao.ingredientes || secao.passos) && (
        <div className="receita-corpo">
          {secao.ingredientes && <Ingredientes itens={secao.ingredientes} />}
          {secao.passos && <Passos passos={secao.passos} />}
        </div>
      )}

      {secao.estagios && (
        <div className="estagios">
          <h3 className="titulo-secao-receita">Estágios de cor</h3>
          <div className="estagios-linha">
            {secao.estagios.map((e, i) => (
              <div key={i} className="estagio">
                <span className="amostra" style={{ background: e.hex }} />
                <small>{e.nome}</small>
              </div>
            ))}
          </div>
        </div>
      )}

      {secao.cargas && <Cargas total={secao.cargas} />}

      <NotasDoPrincipe itens={secao.notas} />

      {secao.interacao && <Revelar pergunta={secao.interacao.pergunta} resposta={secao.interacao.resposta} />}

      {secao.cor && (
        <div className="resultado-final">
          <Frasco cor={secao.cor.hex} pulsando={secao.efeito === "pulso"} />
          <div>
            <span className="rotulo-pequeno">Ponto final</span>
            <strong>{secao.cor.nome}</strong>
            <span className="etiqueta-mao">Propriedade de S. S.</span>
          </div>
        </div>
      )}

      {secao.dedicatoria && <p className="dedicatoria">{secao.dedicatoria}</p>}
      {secao.rodape && <p className="rodape-principe">{secao.rodape}</p>}
    </article>
  );
}
