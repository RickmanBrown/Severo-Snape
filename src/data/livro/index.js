import { prefacio, parte1 } from "./parte1.js";
import { parte2 } from "./parte2.js";
import { parte3 } from "./parte3.js";
import { parte4 } from "./parte4.js";
import { parte5 } from "./parte5.js";

export const capaDoLivro = {
  titulo: "Estudos Avançados no Preparo de Poções",
  autor: "Libatius Borage",
  assinatura: "Este livro é propriedade do Príncipe Mestiço",
};

export { prefacio };
export const partes = [parte1, parte2, parte3, parte4, parte5];

// Escala de classificação do Ministério (Capítulo X)
export const niveis = {
  I: { sigla: "I", nome: "Inofensiva", cor: "#5b8fd6", texto: "Baixo risco e estabilidade garantida, como poções de limpeza e soluções simples. Pode ser produzida em grandes lotes." },
  E: { sigla: "E", nome: "Elementar", cor: "#4caf7a", texto: "Exige supervisão básica e conhecimento técnico. Nível escolar inicial; proibida sem um responsável qualificado." },
  H: { sigla: "H", nome: "Alta Precisão", cor: "#d9a441", texto: "Nível intermediário, com acompanhamento rigoroso de um mestre ou oficial do Ministério.", nota: "Errou a mão, a explosão derruba as paredes da masmorra." },
  K: { sigla: "K", nome: "Apenas Conhecimento", cor: "#b07cc6", texto: "Nível avançado. Para menores de idade, o preparo é permitido só com fins acadêmicos e teóricos; o uso prático é muito restrito." },
  R: { sigla: "R", nome: "Restrita", cor: "#d9663f", texto: "Alta complexidade ou grande potencial de uso indevido, como Veritaserum e Felix Felicis. O Ministério registra cada mililitro produzido." },
  D: { sigla: "D", nome: "Perigosa e Proibida", cor: "#9b1622", texto: "Venenos letais, poções das Artes das Trevas e substâncias de destruição em massa. Uso exclusivo de agentes do Ministério em emergências nacionais.", censurado: true },
  Autoral: { sigla: "✦", nome: "Receita do Príncipe", cor: "#9aa7b8", texto: "Fórmula escrita à mão, fora de qualquer catálogo do Ministério." },
};

// Lista linear de páginas para a navegação do leitor
export function montarPaginas() {
  const paginas = [{ tipo: "capa", id: "capa", titulo: "Capa" }, { tipo: "sumario", id: "sumario", titulo: "Sumário" }];
  paginas.push({ ...prefacio, parte: null, capitulo: null });
  partes.forEach((parte) => {
    parte.capitulos.forEach((cap) => {
      paginas.push({ tipo: "abertura", id: cap.id, titulo: cap.titulo, parte, capitulo: cap });
      cap.secoes.forEach((sec) => paginas.push({ ...sec, parte, capitulo: cap }));
    });
  });
  return paginas;
}

// Texto plano de uma seção, para a busca
export function textoDaSecao(sec) {
  const partesTexto = [sec.titulo, sec.subtitulo, sec.margem];
  if (Array.isArray(sec.descricao)) partesTexto.push(...sec.descricao);
  else partesTexto.push(sec.descricao);
  (sec.ingredientes || []).forEach((i) => partesTexto.push(i.i, i.n));
  (sec.passos || []).forEach((p) => partesTexto.push(typeof p === "string" ? p : [p.x, p.n, p.correcao, p.fase].join(" ")));
  (sec.notas || []).forEach(([a, b]) => partesTexto.push(a, b));
  (sec.blocos || []).forEach((b) => {
    partesTexto.push(b.x, b.original, b.correcao);
    (b.itens || []).forEach((it) => partesTexto.push(Array.isArray(it) ? it.join(" ") : it));
  });
  return partesTexto.filter(Boolean).join(" ");
}

export function normalizar(texto) {
  return (texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
