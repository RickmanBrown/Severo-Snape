import Direitos from "./Direitos.jsx";

function Home({ aoDesvendar }) {
  return (
    <div className="home fade-in">
      <div className="book-badge">Propriedade do Príncipe Mestiço</div>
      <h1>
        O Diário do <br /> <span>Príncipe Mestiço</span>
      </h1>
      <div className="divider" />
      <p className="subtitle">Segredos, poções e memórias escondidos nas margens de um velho livro.</p>
      <button type="button" className="enter-button" onClick={aoDesvendar}>
        Desvendar Segredos
      </button>
      <p className="home-rodape">“Sempre.”</p>
      <Direitos />
    </div>
  );
}

export default Home;
