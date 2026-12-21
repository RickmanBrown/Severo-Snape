import { useEffect, useReducer, useRef, useState } from "react";
import { ingredientePorId, ingredientes, niveisFogo, pocaoPorId, preparos, tiposIngrediente } from "../../data/caldeirao.js";
import { Frasco } from "../livro/Elementos.jsx";
import { DesenhoCaldeirao, DesenhoIngrediente } from "./Desenhos.jsx";
import { estadoInicial, guardarNota, NOTAS, notaDe, reduzir } from "./motor.js";

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function Resultado({ estado, pocao, aoRecomecar, aoSair }) {
  const pronta = estado.fase === "pronta";
  return (
    <div className={`resultado-pocao ${pronta ? "" : "falhou"}`}>
      {pronta && <Frasco cor={pocao.cor} tamanho={70} />}
      <div>
        <span className="passo-contagem">{pronta ? "Poção pronta" : "Caldeirão destruído"}</span>
        <h3>{pronta ? NOTAS[notaDe(estado)].nome : "Trasgo"}</h3>
        <p>
          {pronta
            ? `${pocao.nomeCor}. ${plural(estado.erros, "erro", "erros")} e ${plural(estado.dicas, "dica", "dicas")}.`
            : `Você parou no passo ${estado.passo + 1} de ${pocao.passos.length}.`}
        </p>
        <div className="resultado-botoes">
          <button type="button" className="aba ativa" onClick={aoRecomecar}>{pronta ? "Preparar de novo" : "Tentar de novo"}</button>
          <button type="button" className="aba" onClick={aoSair}>Escolher outra poção</button>
        </div>
      </div>
    </div>
  );
}

function Passo({ estado, pocao, agir }) {
  const [margemDoPasso, setMargemDoPasso] = useState(-1);
  const passo = pocao.passos[estado.passo];
  const margemAberta = margemDoPasso === estado.passo;

  return (
    <div className="passo-cartao">
      <span className="passo-contagem">Passo {estado.passo + 1} de {pocao.passos.length}</span>
      <p className={`passo-texto ${passo.riscado && margemAberta ? "riscado" : ""}`}>{passo.texto}</p>
      {margemAberta && <p className="passo-margem">{passo.margem}</p>}
      {estado.dicaAberta && <p className="passo-dica">{passo.dica}</p>}
      <div className="passo-ajudas">
        {passo.margem && !margemAberta && (
          <button type="button" className="ajuda margem-botao" onClick={() => setMargemDoPasso(estado.passo)}>✎ Ler a margem</button>
        )}
        {!estado.dicaAberta && (
          <button type="button" className="ajuda" onClick={() => agir({ tipo: "dica" })}>Pedir dica (baixa a nota)</button>
        )}
      </div>
    </div>
  );
}

function Ferramenta({ nome, children }) {
  return (
    <div className="grupo-ferramenta" role="group" aria-label={nome}>
      <span>{nome}</span>
      <div>{children}</div>
    </div>
  );
}

export default function Bancada({ pocaoId, aoSair }) {
  const pocao = pocaoPorId.get(pocaoId);
  const [estado, agir] = useReducer(reduzir, pocaoId, estadoInicial);
  const [preparo, setPreparo] = useState("inteiro");
  const [tipo, setTipo] = useState("todos");
  const topo = useRef(null);

  const { evento, fase } = estado;
  const restantes = pocao.chances - estado.erros;
  const lista = tipo === "todos" ? ingredientes : ingredientes.filter((i) => i.tipo === tipo);
  const caindo = evento.tipo === "ingrediente" ? ingredientePorId.get(evento.id) : null;

  useEffect(() => {
    if (fase === "pronta") guardarNota(pocaoId, notaDe(estado));
  }, [estado, fase, pocaoId]);

  // ao abrir a bancada e ao terminar, mostra o caldeirão
  useEffect(() => {
    topo.current?.scrollIntoView({ block: "start" });
  }, [fase]);

  const colocar = (item) => {
    agir({ tipo: "ingrediente", id: item.id, preparo });
    setPreparo("inteiro");
  };

  return (
    <div className="bancada" ref={topo}>
      <div className="bancada-topo">
        <button type="button" className="ajuda" onClick={aoSair}>← Outras poções</button>
        <h3>{pocao.nome}</h3>
        <span className="chances" role="img" aria-label={plural(restantes, "chance restante", "chances restantes")}>
          {Array.from({ length: pocao.chances }, (_, i) => (
            <i key={i} className={i < restantes ? "" : "perdida"} />
          ))}
        </span>
      </div>

      <div className="coluna-caldeirao">
        <div className={`palco ${evento.tipo === "explosao" ? "clarao" : ""}`} style={{ "--cor-pocao": estado.cor ?? "transparent" }}>
          <div key={evento.tipo === "erro" ? `e${evento.n}` : "calmo"} className={evento.tipo === "erro" ? "tremor" : ""}>
            <DesenhoCaldeirao estado={estado} caindo={caindo} brilho={pocao.brilho && fase === "pronta"} />
          </div>
        </div>
        <p className={`fala-snape tom-${estado.tom}`} role="status">“{estado.fala}”</p>
        {fase === "preparando"
          ? <Passo estado={estado} pocao={pocao} agir={agir} />
          : <Resultado estado={estado} pocao={pocao} aoRecomecar={() => agir({ tipo: "recomecar" })} aoSair={aoSair} />}
      </div>

      <fieldset className="coluna-acoes" disabled={fase !== "preparando"}>
        <legend className="so-leitor">Bancada de preparo</legend>

        <div className="ferramentas">
          <Ferramenta nome="Fogo">
            {niveisFogo.map((nome, nivel) => (
              <button key={nome} type="button" className={`aba ${estado.fogo === nivel ? "ativa" : ""}`} aria-pressed={estado.fogo === nivel} onClick={() => agir({ tipo: "fogo", nivel })}>
                {nome}
              </button>
            ))}
          </Ferramenta>
          <Ferramenta nome="Mexer">
            <button type="button" className="aba" onClick={(e) => agir({ tipo: "mexer", sentido: "horario", tempo: e.timeStamp })}>↻ Horário</button>
            <button type="button" className="aba" onClick={(e) => agir({ tipo: "mexer", sentido: "anti", tempo: e.timeStamp })}>↺ Anti-horário</button>
          </Ferramenta>
          <Ferramenta nome="Outras ações">
            <button type="button" className="aba" onClick={() => agir({ tipo: "esperar" })}>Esperar</button>
            <button type="button" className="aba" onClick={() => agir({ tipo: "varinha" })}>Usar a varinha</button>
          </Ferramenta>
          <Ferramenta nome="Preparo do próximo ingrediente">
            {preparos.map((p) => (
              <button key={p.id} type="button" className={`aba ${preparo === p.id ? "ativa" : ""}`} aria-pressed={preparo === p.id} onClick={() => setPreparo(p.id)}>
                {p.nome}
              </button>
            ))}
          </Ferramenta>
        </div>

        <div className="prateleira-topo">
          <h4>Prateleira</h4>
          <div className="filtros-prateleira" role="group" aria-label="Filtrar ingredientes">
            {tiposIngrediente.map((t) => (
              <button key={t.id} type="button" className={`ajuda ${tipo === t.id ? "ativa" : ""}`} aria-pressed={tipo === t.id} onClick={() => setTipo(t.id)}>
                {t.nome}
              </button>
            ))}
          </div>
        </div>
        <div className="prateleira">
          {lista.map((item) => (
            <button key={item.id} type="button" className="ingrediente-botao" onClick={() => colocar(item)}>
              <DesenhoIngrediente item={item} />
              <span>{item.nome}</span>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
