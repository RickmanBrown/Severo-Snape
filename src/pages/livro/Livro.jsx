import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { capaDoLivro, montarPaginas, normalizar, partes, textoDaSecao } from "../../data/livro/index.js";
import Blocos from "./Blocos.jsx";
import Receita from "./Receita.jsx";
import { Margem } from "./Elementos.jsx";
import "./Livro.css";

const paginas = montarPaginas();
const indicePorId = new Map(paginas.map((p, i) => [p.id, i]));
const textoBusca = paginas.map((p) => (p.tipo === "receita" || p.tipo === "texto" ? normalizar(textoDaSecao(p)) : ""));
const CHAVE_PAGINA = "diario-principe:pagina";

function paginaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE_PAGINA);
    return indicePorId.get(salvo) ?? 0;
  } catch {
    return 0;
  }
}

function Capa({ aoAbrir }) {
  return (
    <div className="capa">
      <div className="capa-moldura">
        <span className="capa-ornamento">❧</span>
        <h1 className="capa-titulo">{capaDoLivro.titulo}</h1>
        <div className="capa-divisor" />
        <p className="capa-autor">{capaDoLivro.autor}</p>
        <p className="capa-edicao">Edição revista para alunos do sexto ano</p>
        <p className="capa-assinatura">{capaDoLivro.assinatura}</p>
        <button type="button" className="btn-tinta" onClick={aoAbrir}>
          Abrir o livro
        </button>
      </div>
    </div>
  );
}

function Sumario({ irParaId }) {
  return (
    <div className="sumario">
      <h2 className="titulo-pagina">Sumário</h2>
      <p className="sumario-intro">Cinco partes, dezessete capítulos e as correções de um aluno que sabia mais que o autor.</p>
      <button type="button" className="sumario-prefacio" onClick={() => irParaId("prefacio")}>
        Prefácio
      </button>
      {partes.map((parte) => (
        <section key={parte.id} className="sumario-parte">
          <h3>
            <span>{parte.numero}</span> {parte.titulo} <small>{parte.ano}</small>
          </h3>
          <ul>
            {parte.capitulos.map((cap) => (
              <li key={cap.id}>
                <button type="button" onClick={() => irParaId(cap.id)}>
                  <span className="sumario-num">{cap.numero}</span>
                  <span className="sumario-titulo">{cap.titulo}</span>
                  <span className="sumario-pontos" />
                  <span className="sumario-qtd">{indicePorId.get(cap.id) + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Margem>Pule a teoria por sua conta e risco. Os que pulam costumam aparecer na Ala Hospitalar.</Margem>
    </div>
  );
}

function AberturaCapitulo({ pagina, irParaId }) {
  const { capitulo, parte } = pagina;
  return (
    <div className="abertura-capitulo">
      <p className="abertura-parte">
        {parte.numero} · {parte.titulo}
      </p>
      <span className="abertura-numero">{capitulo.numero}</span>
      <h2 className="abertura-titulo">{capitulo.titulo}</h2>
      <div className="capa-divisor" />
      {capitulo.abertura && <p className="abertura-texto">{capitulo.abertura}</p>}
      <Margem>{capitulo.margemAbertura}</Margem>
      <ol className="abertura-lista">
        {capitulo.secoes.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => irParaId(s.id)}>
              {s.tipo === "receita" && <span className="icone-receita" title="Receita">⚗</span>}
              {s.titulo}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Texto({ pagina }) {
  return (
    <article className={`texto-secao ${pagina.tema ? `tema-${pagina.tema}` : ""}`}>
      <header>
        <h2 className="titulo-pagina">{pagina.titulo}</h2>
        {pagina.subtitulo && <p className="receita-subtitulo">{pagina.subtitulo}</p>}
      </header>
      <Blocos blocos={pagina.blocos} />
    </article>
  );
}

function Indice({ atualId, irParaId, busca, setBusca, resultados }) {
  const capituloAtual = paginas[indicePorId.get(atualId)]?.capitulo?.id;
  return (
    <nav className="indice" aria-label="Índice do livro">
      <div className="indice-busca">
        <input
          type="search"
          placeholder="Buscar poção, ingrediente…"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar no livro"
        />
      </div>

      {busca.trim() ? (
        <div className="indice-resultados">
          <p className="indice-contagem">
            {resultados.length} {resultados.length === 1 ? "página encontrada" : "páginas encontradas"}
          </p>
          {resultados.map((p) => (
            <button key={p.id} type="button" className={p.id === atualId ? "ativo" : ""} onClick={() => irParaId(p.id)}>
              <small>{p.capitulo?.numero ?? "Prefácio"}</small>
              {p.titulo}
            </button>
          ))}
          {resultados.length === 0 && <p className="correcao-mao">Nada. Talvez você tenha escrito errado. Como sempre.</p>}
        </div>
      ) : (
        <div className="indice-arvore">
          <button type="button" className={`indice-capitulo ${atualId === "sumario" ? "ativo" : ""}`} onClick={() => irParaId("sumario")}>
            Sumário
          </button>
          <button type="button" className={`indice-capitulo ${atualId === "prefacio" ? "ativo" : ""}`} onClick={() => irParaId("prefacio")}>
            Prefácio
          </button>
          {partes.map((parte) => (
            <div key={parte.id} className="indice-parte">
              <p className="indice-parte-titulo">
                {parte.numero} — {parte.titulo}
              </p>
              {parte.capitulos.map((cap) => (
                <details key={cap.id} open={cap.id === capituloAtual}>
                  <summary className={cap.id === capituloAtual ? "atual" : ""}>
                    <span>{cap.numero.replace("Capítulo ", "")}</span> {cap.titulo}
                  </summary>
                  <button type="button" className={atualId === cap.id ? "ativo" : ""} onClick={() => irParaId(cap.id)}>
                    Abertura do capítulo
                  </button>
                  {cap.secoes.map((s) => (
                    <button key={s.id} type="button" className={atualId === s.id ? "ativo" : ""} onClick={() => irParaId(s.id)}>
                      {s.tipo === "receita" && <span className="icone-receita">⚗</span>}
                      {s.titulo}
                    </button>
                  ))}
                </details>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

export default function Livro({ aoVoltar }) {
  const [indice, setIndice] = useState(paginaInicial);
  const [menuAberto, setMenuAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const folhaRef = useRef(null);
  const atual = paginas[indice];

  const irPara = useCallback((i) => {
    if (i < 0 || i >= paginas.length) return;
    setIndice(i);
    setMenuAberto(false);
  }, []);
  const irParaId = useCallback((id) => irPara(indicePorId.get(id) ?? 0), [irPara]);

  const resultados = useMemo(() => {
    const termo = normalizar(busca.trim());
    if (!termo) return [];
    return paginas.filter((_, i) => textoBusca[i].includes(termo));
  }, [busca]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_PAGINA, atual.id);
    } catch {
      /* armazenamento indisponível: segue sem lembrar a página */
    }
    folhaRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [atual.id]);

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight") setIndice((i) => Math.min(i + 1, paginas.length - 1));
      if (e.key === "ArrowLeft") setIndice((i) => Math.max(i - 1, 0));
      if (e.key === "Escape") setMenuAberto(false);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, []);

  const rotulo = atual.capitulo ? `${atual.parte.numero} · ${atual.capitulo.numero}` : atual.titulo;

  let conteudo;
  if (atual.tipo === "capa") conteudo = <Capa aoAbrir={() => irPara(1)} />;
  else if (atual.tipo === "sumario") conteudo = <Sumario irParaId={irParaId} />;
  else if (atual.tipo === "abertura") conteudo = <AberturaCapitulo pagina={atual} irParaId={irParaId} />;
  else if (atual.tipo === "receita") conteudo = <Receita key={atual.id} secao={atual} />;
  else conteudo = <Texto pagina={atual} />;

  return (
    <div className="livro-overlay">
      <header className="livro-barra">
        <button type="button" className="barra-botao" onClick={() => setMenuAberto((v) => !v)} aria-expanded={menuAberto}>
          <span aria-hidden="true">☰</span> Índice
        </button>
        <p className="barra-rotulo">{rotulo}</p>
        <button type="button" className="barra-botao" onClick={aoVoltar}>
          Fechar livro <span aria-hidden="true">✕</span>
        </button>
      </header>

      <div className="livro-corpo">
        <aside className={`livro-lateral ${menuAberto ? "aberta" : ""}`}>
          <Indice atualId={atual.id} irParaId={irParaId} busca={busca} setBusca={setBusca} resultados={resultados} />
        </aside>
        {menuAberto && <button type="button" className="lateral-fundo" aria-label="Fechar índice" onClick={() => setMenuAberto(false)} />}

        <main className="livro-mesa">
          <div className={`folha ${atual.tipo === "capa" ? "folha-capa" : ""} ${atual.tema === "legado" ? "folha-legado" : ""}`} ref={folhaRef}>
            <div key={atual.id} className="folha-conteudo virar-pagina">
              {conteudo}
            </div>
            {atual.tipo !== "capa" && <span className="numero-pagina">— {indice + 1} —</span>}
          </div>
        </main>
      </div>

      <footer className="livro-rodape">
        <button type="button" className="barra-botao" onClick={() => irPara(indice - 1)} disabled={indice === 0}>
          ← Anterior
        </button>
        <div className="progresso" aria-hidden="true">
          <span style={{ width: `${((indice + 1) / paginas.length) * 100}%` }} />
        </div>
        <button type="button" className="barra-botao" onClick={() => irPara(indice + 1)} disabled={indice === paginas.length - 1}>
          Próxima →
        </button>
      </footer>
    </div>
  );
}
