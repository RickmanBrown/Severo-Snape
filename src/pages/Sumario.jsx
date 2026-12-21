const capitulos = [
  { numero: "I", pagina: "Sobre", titulo: "O Príncipe Mestiço: quem sou eu?", resumo: "Oclumência, Sectumsempra e o legado invisível." },
  { numero: "II", pagina: "Livro", titulo: "Poções Avançadas: receitas corrigidas", resumo: "Dezessete capítulos de Borage, riscados e reescritos à mão." },
  { numero: "III", pagina: "Estoque", titulo: "Estoque privado de ingredientes", resumo: "Ervas, criaturas, minerais e instrumentos — com o grau de perigo." },
  { numero: "IV", pagina: "Feiticos", titulo: "Sectumsempra e feitiços autorais", resumo: "As criações do Príncipe e os encantamentos do laboratório." },
  { numero: "V", pagina: "Penseira", titulo: "A Penseira: memórias do diretor", resumo: "A história das poções guardada em frascos de lembrança." },
  { numero: "VI", pagina: "Caldeirao", titulo: "O Caldeirão: aula prática", resumo: "Cinco poções para preparar com as próprias mãos." },
];

function Sumario({ aoNavegar, aoFechar }) {
  return (
    <div className="mensagem-secreta sumario-principal">
      <div className="book-badge">Estudos Avançados no Preparo de Poções</div>
      <h2>Sumário do Diário</h2>
      <div className="divider" />
      <p className="instrucoes">“Este livro é propriedade do Príncipe Mestiço.”</p>

      <nav className="capitulos-lista" aria-label="Capítulos do diário">
        {capitulos.map((c, i) => (
          <div key={c.pagina} className="capitulo-item" style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
            <span>Capítulo {c.numero}</span>
            <button type="button" onClick={() => aoNavegar(c.pagina)}>
              {c.titulo}
            </button>
            <small>{c.resumo}</small>
          </div>
        ))}
      </nav>

      <button type="button" className="back-button" onClick={aoFechar}>
        Fechar o diário
      </button>
    </div>
  );
}

export default Sumario;
