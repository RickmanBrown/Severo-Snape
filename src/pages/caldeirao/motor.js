// Regras do caldeirão, sem nada de tela: recebe o estado e a ação, devolve o novo estado.
import { falaExplosao, falasErro, ingredientePorId, pocaoPorId } from "../../data/caldeirao.js";

export const NOTAS = [
  { id: "otimo", nome: "Ótimo", limite: 0 },
  { id: "excede", nome: "Excede Expectativas", limite: 2 },
  { id: "aceitavel", nome: "Aceitável", limite: 4 },
  { id: "pessimo", nome: "Péssimo", limite: Infinity },
];

// cada erro ou dica pesa um ponto; a posição na lista serve de ordem (0 = melhor)
export const notaDe = ({ erros, dicas }) => NOTAS.findIndex((n) => erros + dicas <= n.limite);

export function estadoInicial(pocaoId) {
  return {
    pocaoId,
    passo: 0,
    progresso: 0,
    fogo: 0,
    erros: 0,
    dicas: 0,
    dicaAberta: false,
    cor: null,
    corBase: null,
    fase: "preparando",
    fala: "Silêncio. O caldeirão está limpo; tente mantê-lo assim.",
    tom: "neutro",
    evento: { n: 0, tipo: null },
    ultimaVolta: null,
  };
}

function misturar(de, para, fracao) {
  if (!de) return para;
  const canal = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2]
    .map((i) => Math.round(canal(de, i) + (canal(para, i) - canal(de, i)) * fracao).toString(16).padStart(2, "0"))
    .join("")}`;
}

function errar(estado, motivo, falaPropria) {
  const pocao = pocaoPorId.get(estado.pocaoId);
  const erros = estado.erros + 1;
  const falas = falasErro[motivo];
  const explodiu = erros >= pocao.chances;
  return {
    ...estado,
    erros,
    fase: explodiu ? "explodiu" : "preparando",
    fala: explodiu ? falaExplosao : (falaPropria ?? falas[estado.erros % falas.length]),
    tom: "erro",
    evento: { n: estado.evento.n + 1, tipo: explodiu ? "explosao" : "erro" },
  };
}

// devolve null quando a ação confere com o passo, ou o motivo do erro
function conferir(faz, acao, estado) {
  if (faz.tipo !== acao.tipo) return acao.tipo;
  if (acao.tipo === "ingrediente") {
    if (faz.id !== acao.id) return "ingrediente";
    if (ingredientePorId.get(acao.id).preparavel && faz.preparo !== acao.preparo) return "preparo";
  }
  if (acao.tipo === "mexer") {
    if (faz.sentido !== acao.sentido) return "mexer";
    if (faz.lento && estado.progresso > 0 && acao.tempo - estado.ultimaVolta < faz.lento) return "pressa";
  }
  if (acao.tipo === "fogo" && faz.nivel !== acao.nivel) return "fogo";
  return null;
}

export function reduzir(estado, acao) {
  if (acao.tipo === "recomecar") return estadoInicial(estado.pocaoId);
  if (estado.fase !== "preparando") return estado;

  const pocao = pocaoPorId.get(estado.pocaoId);
  const passo = pocao.passos[estado.passo];

  if (acao.tipo === "dica") {
    return estado.dicaAberta ? estado : { ...estado, dicaAberta: true, dicas: estado.dicas + 1 };
  }
  if (acao.tipo === "fogo" && acao.nivel === estado.fogo) return estado;

  if (acao.tipo === "ingrediente" && pocao.desastre?.ingrediente === acao.id && estado.fogo > 0) {
    return {
      ...estado,
      erros: pocao.chances,
      fase: "explodiu",
      fala: pocao.desastre.fala,
      tom: "erro",
      evento: { n: estado.evento.n + 1, tipo: "explosao" },
    };
  }

  const motivo = conferir(passo.faz, acao, estado);
  if (motivo) {
    const vazio = !estado.cor && acao.tipo !== "ingrediente";
    const falaPropria = motivo === "ingrediente" ? ingredientePorId.get(acao.id).erro : undefined;
    const comErro = errar(estado, vazio ? "vazio" : motivo, falaPropria);
    // a volta apressada ainda conta para o relógio: é preciso esperar de novo
    return motivo === "pressa" ? { ...comErro, ultimaVolta: acao.tempo } : comErro;
  }

  const progresso = estado.progresso + 1;
  const completo = progresso >= passo.faz.vezes;
  const cor = passo.cor ? misturar(estado.corBase, passo.cor, progresso / passo.faz.vezes) : estado.cor;
  const pronta = completo && estado.passo === pocao.passos.length - 1;

  return {
    ...estado,
    progresso: completo ? 0 : progresso,
    passo: completo && !pronta ? estado.passo + 1 : estado.passo,
    fogo: acao.tipo === "fogo" ? acao.nivel : estado.fogo,
    cor,
    corBase: completo ? cor : estado.corBase,
    dicaAberta: completo ? false : estado.dicaAberta,
    fase: pronta ? "pronta" : "preparando",
    fala: pronta ? pocao.elogio : completo ? (passo.fala ?? "Prossiga.") : estado.tom === "erro" ? "Melhor assim." : estado.fala,
    tom: pronta || (completo && passo.fala) ? "bom" : "neutro",
    evento: { n: estado.evento.n + 1, tipo: pronta ? "pronta" : acao.tipo, id: acao.id, sentido: acao.sentido },
    ultimaVolta: acao.tipo === "mexer" ? acao.tempo : estado.ultimaVolta,
  };
}

/* Melhor nota de cada poção, guardada no navegador */
const CHAVE = "diario-principe:caldeirao";

export function lerNotas() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    return salvo && typeof salvo === "object" ? salvo : {};
  } catch {
    return {};
  }
}

export function guardarNota(pocaoId, nota) {
  const notas = lerNotas();
  if (Number.isInteger(notas[pocaoId]) && notas[pocaoId] <= nota) return;
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...notas, [pocaoId]: nota }));
  } catch {
    /* armazenamento indisponível: segue sem guardar */
  }
}
