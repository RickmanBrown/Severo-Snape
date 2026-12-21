// Conteúdo do caldeirão interativo: prateleira de ingredientes e as cinco poções.
// As fórmulas seguem as receitas que já estão no livro (src/data/livro).

export const tiposIngrediente = [
  { id: "todos", nome: "Todos" },
  { id: "liquido", nome: "Líquidos" },
  { id: "planta", nome: "Plantas" },
  { id: "animal", nome: "Animais" },
  { id: "mineral", nome: "Minerais e pós" },
];

// preparavel: pode ser cortado ou esmagado antes de ir ao caldeirão
export const ingredientes = [
  { id: "agua", nome: "Água purificada", tipo: "liquido", forma: "frasco", cor: "#9cc4d8" },
  { id: "hidromel", nome: "Hidromel", tipo: "liquido", forma: "frasco", cor: "#e0a63a" },
  { id: "xarope-heleboro", nome: "Xarope de heléboro", tipo: "liquido", forma: "frasco", cor: "#8c4a86" },
  { id: "suco-abobora", nome: "Suco de abóbora", tipo: "liquido", forma: "frasco", cor: "#ee8a2a" },
  { id: "infusao-losna", nome: "Infusão de losna", tipo: "liquido", forma: "frasco", cor: "#7d9a4a" },
  { id: "agua-valeriana", nome: "Água da valeriana", tipo: "liquido", forma: "frasco", cor: "#c9b98a" },
  { id: "vinho-sabugueiro", nome: "Vinho de sabugueiro", tipo: "liquido", forma: "frasco", cor: "#7a1734" },
  { id: "essencia-cafe", nome: "Essência de café amargo", tipo: "liquido", forma: "frasco", cor: "#5a3420" },
  { id: "muco-verme", nome: "Muco de verme-cego", tipo: "liquido", forma: "frasco", cor: "#a9c56a" },
  { id: "sangue-salamandra", nome: "Sangue de salamandra", tipo: "liquido", forma: "frasco", cor: "#c8281e", erro: "Sangue de salamandra é fogo líquido. Tire a mão daí." },

  { id: "urtiga", nome: "Urtigas secas", tipo: "planta", forma: "folha", cor: "#7f9550", preparavel: true },
  { id: "helaria", nome: "Folhas de helária", tipo: "planta", forma: "folha", cor: "#2fa866", preparavel: true },
  { id: "menta", nome: "Folhas de menta", tipo: "planta", forma: "folha", cor: "#7fdcab", preparavel: true },
  { id: "valeriana", nome: "Raiz de valeriana", tipo: "planta", forma: "raiz", cor: "#b08a5c", preparavel: true },
  { id: "vagem", nome: "Vagens soporíferas", tipo: "planta", forma: "semente", cor: "#8d6fae", preparavel: true },
  { id: "lirio", nome: "Pétala de lírio branco", tipo: "planta", forma: "flor", cor: "#f4f1ea", preparavel: true },
  { id: "mandragora", nome: "Raiz de mandrágora", tipo: "planta", forma: "raiz", cor: "#8a6a45", preparavel: true },
  { id: "beladona", nome: "Beladona", tipo: "planta", forma: "semente", cor: "#4a3a8c", preparavel: true, erro: "Beladona? Se queria envenenar alguém, bastava pedir a sua opinião." },
  { id: "aconito", nome: "Acônito", tipo: "planta", forma: "flor", cor: "#7568d8", preparavel: true, erro: "Acônito cru. Um lobisomem agradeceria; o seu estômago, não." },
  { id: "ditamno", nome: "Ditamno", tipo: "planta", forma: "folha", cor: "#a8b86a", preparavel: true },
  { id: "moly", nome: "Flor de moly", tipo: "planta", forma: "flor", cor: "#d9d2f5", preparavel: true },

  { id: "presas", nome: "Presas de serpente", tipo: "animal", forma: "presa", cor: "#e9e2cb", preparavel: true },
  { id: "lesmas", nome: "Lesmas-lentas", tipo: "animal", forma: "lesma", cor: "#b98a63", preparavel: true },
  { id: "espinhos", nome: "Espinhos de porco-espinho", tipo: "animal", forma: "presa", cor: "#8f7a66", preparavel: true },
  { id: "lagrima", nome: "Lágrima de criatura leal", tipo: "animal", forma: "gota", cor: "#cfe2ff" },
  { id: "escaravelho", nome: "Escaravelhos", tipo: "animal", forma: "semente", cor: "#2f6b5c", preparavel: true },
  { id: "pena", nome: "Pena de dedo-duro", tipo: "animal", forma: "folha", cor: "#6f9bd8", preparavel: true },
  { id: "pelo-unicornio", nome: "Pelo de unicórnio", tipo: "animal", forma: "raiz", cor: "#eef0f8", preparavel: true, erro: "Pelo de unicórnio custa mais que o seu material inteiro. Devolva." },

  { id: "sal", nome: "Sal marinho africano", tipo: "mineral", forma: "po", cor: "#f1f3f5" },
  { id: "asfodelo", nome: "Asfódelo em pó", tipo: "mineral", forma: "po", cor: "#d8cba4" },
  { id: "obsidiana", nome: "Obsidiana em pó", tipo: "mineral", forma: "po", cor: "#3b3b4a" },
  { id: "prata", nome: "Pó de prata", tipo: "mineral", forma: "po", cor: "#cfd6e4" },
  { id: "bezoar", nome: "Bezoar", tipo: "mineral", forma: "pedra", cor: "#8b7a63", preparavel: true, erro: "Guarde o bezoar. Do jeito que cozinha, vai precisar dele depois." },
  { id: "pedra-lua", nome: "Pedra da lua", tipo: "mineral", forma: "pedra", cor: "#d5dcf0", preparavel: true },
];

export const ingredientePorId = new Map(ingredientes.map((i) => [i.id, i]));

export const preparos = [
  { id: "inteiro", nome: "Inteiro" },
  { id: "cortar", nome: "Cortar" },
  { id: "esmagar", nome: "Esmagar" },
];

export const niveisFogo = ["Apagado", "Brando", "Médio", "Alto"];

const ing = (id, preparo = "inteiro", vezes = 1) => ({ tipo: "ingrediente", id, preparo, vezes });
const mexer = (sentido, vezes, extra) => ({ tipo: "mexer", sentido, vezes, ...extra });
const fogo = (nivel) => ({ tipo: "fogo", nivel, vezes: 1 });
const esperar = { tipo: "esperar", vezes: 1 };
const varinha = { tipo: "varinha", vezes: 1 };

/* Passo: { faz, texto, dica, margem?, cor?, fala? }
   texto  = o que está impresso no livro
   margem = anotação do Príncipe (ler é de graça)
   dica   = a resposta exata (pesa na nota) */
export const pocoes = [
  {
    id: "elixir-sedativo",
    nome: "Elixir Sedativo",
    dificuldade: "Fácil",
    chances: 4,
    resumo: "Acalma os nervos. Três líquidos, fogo baixo e nenhuma desculpa para errar.",
    cor: "#f1c9d3",
    nomeCor: "Rosa pálido",
    elogio: "Rosa pálido. Correto. Beba um gole antes que comece a comemorar.",
    passos: [
      { faz: ing("agua"), texto: "Coloque a água purificada no caldeirão.", dica: "Toque em “Água purificada” na prateleira.", cor: "#9cc4d8" },
      { faz: fogo(1), texto: "Aqueça em fogo brando.", dica: "Escolha “Brando” nos botões do fogo.", fala: "Fogo brando. Vejo que sabe ler." },
      { faz: ing("hidromel"), texto: "Acrescente o hidromel.", dica: "Toque em “Hidromel”.", cor: "#e0a63a" },
      { faz: mexer("horario", 3), texto: "Mexa 3 vezes no sentido horário, até aparecer um vermelho nítido.", dica: "Toque 3 vezes em “Horário”.", cor: "#b5222f", fala: "Vermelho nítido. Continue." },
      { faz: ing("xarope-heleboro"), texto: "Junte o xarope de heléboro.", dica: "Toque em “Xarope de heléboro”.", cor: "#c9486a" },
      { faz: mexer("horario", 2), texto: "Mexa mais 2 vezes no sentido horário. A mistura fica rosada.", dica: "Toque 2 vezes em “Horário”.", cor: "#e58aa3" },
      { faz: fogo(0), texto: "Apague o fogo.", dica: "Escolha “Apagado”." },
      { faz: esperar, texto: "Deixe esfriar naturalmente.", dica: "Toque em “Esperar”.", cor: "#f1c9d3" },
    ],
  },
  {
    id: "cura-furunculos",
    nome: "Solução contra Pústulas",
    dificuldade: "Fácil",
    chances: 4,
    resumo: "A primeira aula de todo aluno, e também o primeiro caldeirão derretido.",
    cor: "#f3f1ea",
    nomeCor: "Pasta branca homogênea",
    elogio: "Uma pasta branca, homogênea, e o caldeirão ainda inteiro. Surpreendente.",
    // espinhos com o fogo aceso derretem o caldeirão na hora
    desastre: { ingrediente: "espinhos", fala: "Garoto idiota! Espinhos de porco-espinho com o fogo aceso? O caldeirão derreteu." },
    passos: [
      { faz: ing("agua"), texto: "Coloque a água purificada no caldeirão.", dica: "Toque em “Água purificada”.", cor: "#9cc4d8" },
      { faz: ing("urtiga"), texto: "Junte as urtigas secas, inteiras.", dica: "Com o preparo em “Inteiro”, toque em “Urtigas secas”.", cor: "#8fae7c" },
      { faz: ing("presas", "esmagar"), texto: "Esmague as presas de serpente no pilão e acrescente o pó.", dica: "Escolha “Esmagar” e depois toque em “Presas de serpente”.", cor: "#b9bf95", fala: "Pó fino. Aceitável." },
      { faz: fogo(3), texto: "Leve ao fogo alto.", dica: "Escolha “Alto” nos botões do fogo." },
      { faz: esperar, texto: "Espere ferver por dois minutos e dez segundos.", dica: "Toque em “Esperar”.", cor: "#a7b58a" },
      { faz: mexer("anti", 4), texto: "Mexa 4 vezes no sentido anti-horário, até o líquido ficar incolor.", dica: "Toque 4 vezes em “Anti-horário”.", cor: "#e3ecee" },
      { faz: fogo(0), texto: "Apague o fogo antes de continuar.", margem: "Todo ano alguém pula esta linha. Todo ano perdemos um caldeirão.", dica: "Escolha “Apagado”." },
      { faz: ing("lesmas", "esmagar"), texto: "Amasse as lesmas até virarem pasta e acrescente.", dica: "Escolha “Esmagar” e toque em “Lesmas-lentas”.", cor: "#d3c3ab" },
      { faz: ing("espinhos"), texto: "Junte os espinhos de porco-espinho, inteiros.", dica: "Com o preparo em “Inteiro”, toque em “Espinhos de porco-espinho”.", cor: "#ddd3c2", fala: "Com o fogo apagado. Já sabe mais que metade da turma." },
      { faz: mexer("horario", 5), texto: "Dê 5 voltas no sentido horário.", dica: "Toque 5 vezes em “Horário”.", cor: "#ebe6da" },
      { faz: esperar, texto: "Deixe repousar até esfriar por completo.", dica: "Toque em “Esperar”.", cor: "#f3f1ea" },
    ],
  },
  {
    id: "elixir-da-euforia",
    nome: "Elixir da Euforia",
    dificuldade: "Média",
    chances: 3,
    resumo: "Alegria engarrafada. O livro erra a temperatura, então confie na margem.",
    cor: "#b8c95a",
    nomeCor: "Amarelo-esverdeado",
    elogio: "Amarelo-esverdeado, sem um único ataque de riso. Eu quase sorri. Quase.",
    passos: [
      { faz: ing("agua"), texto: "Encha o caldeirão com a base de sempre.", dica: "A base é “Água purificada”.", cor: "#9cc4d8" },
      { faz: ing("helaria"), texto: "Acrescente sete folhas de helária, sem parti-las.", dica: "Preparo “Inteiro” e “Folhas de helária”.", cor: "#86c7a4" },
      { faz: fogo(1), texto: "Aqueça devagar, até o verde-esmeralda.", dica: "Fogo “Brando”.", cor: "#1fa463", fala: "Esmeralda. A única cor que vale a pena nesta escola." },
      { faz: ing("menta", "esmagar"), texto: "Junte a menta, reduzida a uma polpa fina.", dica: "“Esmagar” e “Folhas de menta”.", cor: "#3fae74", fala: "A menta corta os efeitos colaterais. Bem pensado, ainda que por mim." },
      { faz: fogo(2), texto: "Eleve o fogo ao máximo.", riscado: true, margem: "Máximo, não! Calor demais evapora a menta e o resultado é um ataque de riso imbecil. Só um pouco acima do brando.", dica: "Fogo “Médio”." },
      { faz: ing("helaria", "cortar"), texto: "Adicione o resto da helária em pedacinhos.", dica: "“Cortar” e “Folhas de helária”.", cor: "#1d4d2c" },
      { faz: ing("suco-abobora"), texto: "No verde-escuro, despeje algo doce e alaranjado.", dica: "“Suco de abóbora”.", cor: "#6f7f33" },
      { faz: mexer("horario", 6), texto: "Mexa no sentido horário até a cor estabilizar em amarelo-esverdeado.", dica: "6 voltas em “Horário”.", cor: "#b8c95a" },
    ],
  },
  {
    id: "morto-vivo",
    nome: "Poção do Morto-Vivo",
    dificuldade: "Difícil",
    chances: 3,
    resumo: "O sono que imita a morte. Não use fogo, e não acredite em tudo que está impresso.",
    cor: "#0e1a3a",
    nomeCor: "Azul-escuro límpido",
    elogio: "Uma gota bastaria para adormecer a escola inteira. Perfeita. Não repita isso a ninguém.",
    passos: [
      { faz: ing("agua"), texto: "Comece pela água.", dica: "“Água purificada”.", cor: "#9cc4d8" },
      { faz: ing("sal"), texto: "Pingue o sal vindo da África.", dica: "“Sal marinho africano”.", cor: "#c3d8e0" },
      { faz: esperar, texto: "Silêncio absoluto por cinco minutos.", dica: "“Esperar”." },
      { faz: ing("infusao-losna", "inteiro", 2), texto: "Incline o caldeirão à direita e pingue a losna. Incline à esquerda e pingue de novo.", dica: "“Infusão de losna” duas vezes.", cor: "#7a1f3d", fala: "Groselha. Exatamente o tom que eu esperava." },
      { faz: ing("vagem", "esmagar"), texto: "Corte as doze vagens soporíferas.", riscado: true, margem: "Não corte! Use o lado plano da adaga de prata: o sumo sai com muito mais facilidade.", dica: "“Esmagar” e “Vagens soporíferas”.", cor: "#8a3a66", fala: "O lado plano da lâmina. Você leu a margem." },
      { faz: ing("agua-valeriana"), texto: "Acrescente a valeriana.", riscado: true, margem: "Ainda não a raiz. Só a água em que ela ficou de molho.", dica: "“Água da valeriana”.", cor: "#9a5f8e" },
      { faz: mexer("horario", 10), texto: "Dez voltas no sentido horário, até o lilás.", dica: "10 voltas em “Horário”.", cor: "#b69ad6" },
      { faz: mexer("anti", 7), texto: "Mexa no sentido anti-horário até ficar clara como água.", riscado: true, margem: "Sete voltas, nem uma a mais. Depois, uma única no sentido horário.", dica: "7 voltas em “Anti-horário”.", cor: "#d3cbe6" },
      { faz: mexer("horario", 1), texto: "Continue mexendo no sentido anti-horário.", riscado: true, margem: "A cada sete anti-horárias, uma no sentido horário.", dica: "1 volta em “Horário”.", cor: "#e9eef2", fala: "Clara como água. Slughorn levaria o crédito por isso." },
      { faz: ing("valeriana", "cortar"), texto: "Adicione a raiz de valeriana, picada em quadrados.", dica: "“Cortar” e “Raiz de valeriana”.", cor: "#c9cfe0" },
      { faz: mexer("anti", 10), texto: "Mais dez voltas no sentido anti-horário.", dica: "10 voltas em “Anti-horário”.", cor: "#8fa0c8" },
      { faz: ing("asfodelo", "inteiro", 3), texto: "Acrescente o asfódelo em três punhados, como areia numa ampulheta.", dica: "“Asfódelo em pó” três vezes.", cor: "#4d629b" },
      { faz: mexer("anti", 10), texto: "Dez voltas no sentido anti-horário.", dica: "10 voltas em “Anti-horário”.", cor: "#263a70" },
      { faz: mexer("horario", 8), texto: "Agora oito, no sentido oposto.", dica: "8 voltas em “Horário”.", cor: "#152449" },
      { faz: esperar, texto: "Dois minutos e meio de descanso.", dica: "“Esperar”.", cor: "#0e1a3a" },
    ],
  },
  {
    id: "sempiternus",
    nome: "Poção Sempiternus",
    dificuldade: "Especial",
    chances: 2,
    resumo: "Criação do Príncipe. O livro não ensina; ele apenas sugere. Mexa devagar.",
    cor: "#2a1433",
    nomeCor: "Roxo quase negro com fios de prata",
    brilho: true,
    elogio: "A vida acaba, a cortina se fecha, mas a voz continua ecoando. Always.",
    passos: [
      { faz: ing("vinho-sabugueiro"), texto: "Comece pela voz: uma taça do que amadurece no sabugueiro.", dica: "“Vinho de sabugueiro”.", cor: "#7a1734" },
      { faz: fogo(1), texto: "Desperte o vapor, mas nunca a fervura.", dica: "Fogo “Brando”.", cor: "#8c1f42" },
      { faz: ing("lirio", "inteiro", 7), texto: "Sete promessas brancas, intactas, uma de cada vez.", margem: "O nome dela era o da flor.", dica: "“Pétala de lírio branco” 7 vezes, inteira.", cor: "#b98aa8", fala: "Sete. Nenhuma promessa quebrada." },
      { faz: ing("obsidiana"), texto: "Traga a profundidade da sombra.", dica: "“Obsidiana em pó”.", cor: "#17121c" },
      { faz: mexer("horario", 3, { lento: 1000 }), texto: "Três voltas com os ponteiros do relógio, com a lentidão de quem conta uma história importante.", margem: "Apressado, a voz sai trêmula. Respire entre uma volta e outra.", dica: "3 voltas em “Horário”, com mais de 1 segundo entre elas.", cor: "#120d18", fala: "Negra como tinta, com brilho de seda." },
      { faz: ing("lagrima"), texto: "Pingue o vínculo no centro.", dica: "“Lágrima de criatura leal”.", cor: "#6d6a8c", fala: "Uma onda de prata na superfície. Ela ainda está aí." },
      { faz: ing("essencia-cafe"), texto: "Algo amargo, para o sarcasmo e a prontidão.", dica: "“Essência de café amargo”.", cor: "#33202e" },
      { faz: ing("prata"), texto: "Uma pitada do brilho da inteligência.", dica: "“Pó de prata”.", cor: "#4a3a5c" },
      { faz: varinha, texto: "Divida o vapor ao meio. A colher não serve para isso.", dica: "Toque em “Usar a varinha”.", cor: "#3a2548" },
      { faz: mexer("anti", 3, { lento: 1000 }), texto: "Três voltas contra o tempo, sem pressa.", dica: "3 voltas em “Anti-horário”, com mais de 1 segundo entre elas.", cor: "#2a1433" },
    ],
  },
];

export const pocaoPorId = new Map(pocoes.map((p) => [p.id, p]));

export const falasErro = {
  ingrediente: ["Isso não está na receita. Ou não estava, até você aparecer.", "Leia o passo outra vez. Devagar, se for preciso.", "O ingrediente errado, com enorme confiança. Notável."],
  preparo: ["O ingrediente é esse, mas não preparado desse jeito.", "Inteiro, cortado ou esmagado: há uma diferença, embora lhe escape."],
  mexer: ["Pare de mexer. Isto não é sopa.", "Uma volta fora de hora e a poção talha.", "Sentido e momento importam. Você errou pelo menos um."],
  fogo: ["Mexer no fogo agora? Que ideia inflamável.", "Temperatura errada. O caldeirão sentiu."],
  esperar: ["Ficar parado não vai prepará-la por você.", "Não é hora de descansar."],
  varinha: ["Guarde a varinha. Aqui não há movimentos tolos com ela.", "Preparo de poções dispensa esse aceno inútil."],
  pressa: ["Devagar! A voz sai trêmula quando você se apressa."],
  vazio: ["O caldeirão está vazio. Comece pela base líquida."],
};
export const falaExplosao = "Fora. Limpe as paredes, o teto e, se sobrar tempo, a sua reputação.";
