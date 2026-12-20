import { useMemo, useState } from "react";
import { estoque, gruposEstoque, rotuloPerigo } from "../data/estoque.js";
import { normalizar } from "../data/livro/index.js";

function Estoque({ aoVoltar }) {
  const [grupo, setGrupo] = useState("botanico");
  const [busca, setBusca] = useState("");
  const [soPerigosos, setSoPerigosos] = useState(false);

  const grupoAtual = gruposEstoque.find((g) => g.id === grupo);

  const itens = useMemo(() => {
    const termo = normalizar(busca.trim());
    const fonte = termo
      ? gruposEstoque.flatMap((g) => estoque[g.id].map((item) => ({ ...item, grupo: g.id })))
      : estoque[grupo].map((item) => ({ ...item, grupo }));
    return fonte.filter(
      (item) =>
        (!termo || normalizar(`${item.nome} ${item.texto}`).includes(termo)) &&
        (!soPerigosos || (item.perigo ?? 0) >= 2),
    );
  }, [grupo, busca, soPerigosos]);

  const simboloDe = (id) => gruposEstoque.find((g) => g.id === id)?.simbolo;

  return (
    <section className="pagina-secao fade-in">
      <header className="pagina-cabecalho">
        <div className="book-badge">Capítulo III</div>
        <h2>Estoque Privado de Ingredientes</h2>
        <div className="divider" />
        <p className="instrucoes">
          Prateleiras das masmorras, catalogadas pelo próprio Príncipe. Os crânios indicam o quanto cada frasco pode ferir você.
        </p>
      </header>

      <div className="estoque-controles">
        <div className="abas" role="tablist" aria-label="Categorias do estoque">
          {gruposEstoque.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={grupo === g.id && !busca}
              className={`aba ${grupo === g.id && !busca ? "ativa" : ""}`}
              onClick={() => {
                setGrupo(g.id);
                setBusca("");
              }}
            >
              <span aria-hidden="true">{g.simbolo}</span> {g.nome}
              <small>{estoque[g.id].length}</small>
            </button>
          ))}
        </div>
        <div className="estoque-filtros">
          <input
            type="search"
            className="campo-busca"
            placeholder="Procurar em todas as prateleiras…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Procurar ingrediente"
          />
          <label className="filtro-perigo">
            <input type="checkbox" checked={soPerigosos} onChange={(e) => setSoPerigosos(e.target.checked)} />
            Só os perigosos ☠☠
          </label>
        </div>
      </div>

      <p className="estoque-legenda">
        {busca ? `Resultado em todas as prateleiras: ${itens.length}` : `${grupoAtual.descricao} — ${itens.length} itens`}
      </p>

      <div className="estoque-grid">
        {itens.map((item, i) => (
          <article
            key={`${item.grupo}-${item.nome}`}
            className={`ingrediente-card perigo-nivel-${item.perigo ?? 0}`}
            style={{ animationDelay: `${Math.min(i, 12) * 0.04}s` }}
          >
            <div className="card-topo">
              <span className="card-simbolo" aria-hidden="true">{simboloDe(item.grupo)}</span>
              {item.perigo !== undefined && (
                <span className="card-perigo" title={rotuloPerigo[item.perigo]}>
                  {item.perigo === 0 ? "✓" : "☠".repeat(item.perigo)}
                  <small>{rotuloPerigo[item.perigo]}</small>
                </span>
              )}
            </div>
            <h3>{item.nome}</h3>
            <p>{item.texto}</p>
            {item.nota && <p className="card-nota">{item.nota}</p>}
          </article>
        ))}
        {itens.length === 0 && <p className="vazio">Prateleira vazia. Alguém andou roubando do meu estoque outra vez.</p>}
      </div>

      <button type="button" className="back-button" onClick={aoVoltar}>
        Voltar ao Sumário
      </button>
    </section>
  );
}

export default Estoque;
