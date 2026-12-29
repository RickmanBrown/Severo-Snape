# 🧪 O Diário do Príncipe Mestiço

Um projeto imersivo de Front-end inspirado no universo de Harry Potter, focado na experiência de usuário (UX) e em transições cinematográficas. Este site serve como a porta de entrada para o "Livro de Poções Avançadas" de Severus Snape.

## 🪄 Funcionalidades
- **Capa Imersiva:** Layout dividido com o retrato em 100% da altura, partículas mágicas e tipografia épica.
- **Transição de Tinta:** Mancha de tinta negra que engole a tela a cada troca de capítulo.
- **O Livro de Poções:** Leitor em tela cheia com 5 partes e 17 capítulos — teoria, catálogos e dezenas de receitas com ingredientes, modo de preparo, correções riscadas à mão pelo Príncipe, carimbos ("Confidencial", "Letal se mal preparada"), amostra da cor final e efeitos de vapor, faíscas e névoa.
- **Busca e índice:** Índice lateral por capítulo, busca por poção ou ingrediente e navegação pelas setas do teclado. O livro lembra a última página lida.
- **Estoque Privado:** Catálogo de ervas, insumos animais, minerais, instrumentos e equipamentos de proteção, com filtro e grau de perigo.
- **Feitiços Autorais:** Sectumsempra, Levicorpus, Muffliato e os encantamentos usados no laboratório, com animação ao "pronunciar".
- **A Penseira:** Linha do tempo da história das poções em frascos de memória.
- **O Caldeirão:** Preparo interativo de cinco poções (duas fáceis, uma média, uma difícil e uma especial), com 34 ingredientes, fogo, colher, anotações do Príncipe e nota final guardada no navegador.

## 🛠️ Tecnologias Utilizadas
- **React.js + Vite** (estrutura e estado — 100% front-end, sem backend nem banco de dados)
- **CSS3** (keyframes, grid, flexbox e efeitos visuais)
- **Google Fonts** (Cinzel, IM Fell English, Lora, Caveat e Kolker Brush)

## 🔒 Segurança e celular
- **HTTPS obrigatório:** no site publicado, quem entrar por `http://` é levado para `https://`, e a política de segurança do `index.html` (`upgrade-insecure-requests`) faz o navegador pedir tudo por HTTPS. Ao publicar, ative também a opção de HTTPS da hospedagem (no GitHub Pages: *Settings → Pages → Enforce HTTPS*).
- **Sem dados pessoais:** o site não tem formulários, login, banco de dados nem chaves de API. O único dado guardado é o progresso (página do livro e notas do caldeirão), no próprio navegador.
- **Leve no celular:** retrato em WebP de dois tamanhos e efeitos contínuos simplificados em telas de toque.

## ▶️ Como rodar
```bash
npm install
npm run dev
```

Todo o conteúdo fica em arquivos estáticos dentro de `src/data/`.

## ✒️ "Este livro é propriedade do Príncipe Mestiço"
Projeto desenvolvido como estudo de interface e lógica de transição.

## ©️ Direitos autorais
© 2026 Rickman Brown. Todos os direitos reservados. O código, o design e os textos originais não podem ser copiados, modificados ou distribuídos sem autorização. Veja o arquivo [LICENSE](LICENSE).

Este é um projeto de fã, sem fins lucrativos e sem vínculo oficial. Harry Potter, Severo Snape e os personagens e elementos relacionados pertencem a J.K. Rowling e à Warner Bros. Entertainment Inc.
