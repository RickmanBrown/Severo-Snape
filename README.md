# ⚗️ O Diário do Príncipe Mestiço

> *"Este livro é propriedade do Príncipe Mestiço."*

Um site imersivo inspirado no exemplar de **Estudos Avançados no Preparo de Poções** que pertenceu a Severo Snape: receitas riscadas e corrigidas à mão, um estoque de ingredientes, feitiços escritos na margem, uma Penseira de memórias e um caldeirão para preparar poções de verdade.

É 100% front-end: não tem servidor, banco de dados nem login. Funciona no computador, no tablet e no celular.

![Tela inicial do Diário do Príncipe Mestiço](docs/imagens/capa.jpg)

## 📖 O que tem no diário

| Capítulo | Página | O que você encontra |
|---|---|---|
| I | **Sobre o Príncipe** | Quem foi o Príncipe Mestiço, Oclumência e o legado das suas criações. |
| II | **Livro de Poções** | Leitor em tela cheia com 5 partes, 17 capítulos e 50 receitas, busca por poção ou ingrediente e índice lateral. O livro lembra a última página lida. |
| III | **Estoque privado** | 68 ingredientes, instrumentos e equipamentos de proteção, com busca e grau de perigo de ☠ a ☠☠☠. |
| IV | **Feitiços** | 14 feitiços, das criações do Príncipe aos encantamentos do laboratório, com animação ao "pronunciar". |
| V | **A Penseira** | 13 memórias em frascos contam a história das poções, da pré-história até o "Always". |
| VI | **O Caldeirão** | Aula prática: prepare cinco poções com as próprias mãos. |

As receitas do livro trazem os detalhes que fazem dele o exemplar do Príncipe: instruções impressas riscadas com a correção escrita por cima, anotações na margem, carimbos como "Confidencial" e "Letal se mal preparada", a cor final de cada poção num frasco e efeitos de vapor, faíscas e névoa.

![Receita da Poção do Morto-Vivo aberta no livro, com o índice e a busca ao lado](docs/imagens/livro.jpg)

## 🔥 O caldeirão

Escolha uma poção e siga os passos usando a bancada: ingredientes da prateleira (inteiros, cortados ou esmagados), quatro níveis de fogo, a colher nos dois sentidos, o tempo de espera e a varinha. O líquido muda de cor a cada passo e o Snape comenta cada acerto e cada erro.

| Dificuldade | Poção | Passos | Chances |
|---|---|---|---|
| Fácil | Elixir Sedativo | 8 | 4 |
| Fácil | Solução contra Pústulas | 11 | 4 |
| Média | Elixir da Euforia | 8 | 3 |
| Difícil | Poção do Morto-Vivo | 15 | 3 |
| Especial | Poção Sempiternus | 10 | 2 |

- **Chances:** cada erro custa uma. Quando acabam, o caldeirão explode e a nota é **Trasgo**.
- **A margem do Príncipe:** nas poções mais difíceis, o livro impresso às vezes está errado. Ler a anotação da margem é de graça; pedir dica baixa a nota.
- **Nota final:** de **Ótimo** a **Péssimo**. A melhor nota de cada poção fica guardada no navegador.
- **Armadilhas:** a prateleira tem 34 ingredientes, vários só para confundir. E há duas surpresas no caminho, uma delas na Solução contra Pústulas.

![Bancada do caldeirão preparando o Elixir da Euforia, com a anotação do Príncipe corrigindo o livro](docs/imagens/caldeirao.jpg)

## 📱 Celular e tablet

<p>
  <img src="docs/imagens/celular-capa.jpg" alt="Tela inicial no celular" width="260" />
  &nbsp;
  <img src="docs/imagens/celular-caldeirao.jpg" alt="Caldeirão no celular" width="260" />
</p>

- O layout se adapta ao celular (em pé e deitado), ao tablet e ao computador.
- No celular, o caldeirão fica preso no topo enquanto a prateleira rola.
- Toques respondem na hora e os efeitos que dependiam do mouse também funcionam ao toque.
- O retrato da capa é carregado em WebP no tamanho da tela (42 KB no celular), e os efeitos contínuos são mais leves em telas de toque para a rolagem ficar lisa.

## ▶️ Como rodar

É preciso ter o [Node.js](https://nodejs.org/) 20.19 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em modo de desenvolvimento, atualizando a cada alteração. |
| `npm run build` | Gera a versão de publicação na pasta `dist/`. |
| `npm run preview` | Mostra a versão de publicação no computador, para conferir antes de subir. |
| `npm run lint` | Verifica o código com o ESLint. |

Para testar no celular, ligue o computador e o celular no mesmo Wi-Fi, rode `npm run dev -- --host` e abra no celular o endereço de rede que aparece no terminal.

## ✏️ Como editar o conteúdo

Todo o texto do site fica em arquivos simples dentro de `src/data/`, sem precisar mexer nas telas:

| Arquivo | Conteúdo |
|---|---|
| `src/data/livro/parte1.js` a `parte5.js` | Capítulos e receitas do livro. |
| `src/data/livro/index.js` | Capa, prefácio e a escala de classificação das poções. |
| `src/data/estoque.js` | Ingredientes, instrumentos e equipamentos de proteção. |
| `src/data/feiticos.js` | Feitiços e as categorias deles. |
| `src/data/penseira.js` | Memórias da Penseira e as citações da bacia. |
| `src/data/caldeirao.js` | Ingredientes da prateleira, as cinco poções do caldeirão e as falas do Snape. |

## 🗂️ Estrutura do projeto

```text
├── docs/imagens/        fotos usadas neste README
├── public/img/          retrato da capa (WebP)
├── src/
│   ├── data/            todo o conteúdo do diário
│   ├── pages/
│   │   ├── livro/       leitor do livro de poções
│   │   ├── caldeirao/   bancada, regras e desenhos do caldeirão
│   │   └── *.jsx        capa, sumário, estoque, feitiços, Penseira e rodapé
│   ├── App.jsx          troca de páginas e transição de tinta
│   ├── armazenamento.js progresso salvo no navegador
│   └── main.jsx         ponto de entrada
├── index.html
└── vite.config.js       configuração do Vite e política de segurança
```

Feito com **React 19** e **Vite 7**, CSS puro (grid, flexbox e animações) e as fontes Cinzel, IM Fell English, Lora, Caveat e Kolker Brush do Google Fonts.

## 🔒 Segurança e privacidade

- **HTTPS obrigatório:** no site publicado, quem entrar por `http://` é levado para `https://`, e a política de segurança do `index.html` faz o navegador pedir tudo por HTTPS e bloqueia scripts de outros sites.
- **Sem dados pessoais:** não há formulários, login, banco de dados nem chaves de API. O único dado guardado é o progresso (a página do livro e as notas do caldeirão), e ele fica só no navegador de quem visita.

## 🚀 Publicação

Rode `npm run build` e publique a pasta `dist/` em qualquer hospedagem de sites estáticos (GitHub Pages, Netlify, Vercel ou Cloudflare Pages). Na hospedagem, ative a opção de HTTPS obrigatório (no GitHub Pages: *Settings → Pages → Enforce HTTPS*).

Se o site ficar numa subpasta, como `usuario.github.io/Severo-Snape/`, defina `base: '/Severo-Snape/'` no `vite.config.js` antes do build.

## ©️ Direitos autorais

© 2026 Rickman Brown. Todos os direitos reservados. O código, o design e os textos originais não podem ser copiados, modificados ou distribuídos sem autorização. Veja o arquivo [LICENSE](LICENSE).

Este é um projeto de fã, sem fins lucrativos e sem vínculo oficial. Harry Potter, Severo Snape e os personagens e elementos relacionados pertencem a J.K. Rowling e à Warner Bros. Entertainment Inc.
