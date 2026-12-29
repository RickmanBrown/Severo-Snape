import { useEffect, useRef, useState } from "react";
import "./App.css";
import Home from "./pages/Home.jsx";
import Sumario from "./pages/Sumario.jsx";
import Sobre from "./pages/Sobre.jsx";
import Livro from "./pages/livro/Livro.jsx";
import Estoque from "./pages/Estoque.jsx";
import Feiticos from "./pages/Feiticos.jsx";
import Penseira from "./pages/Penseira.jsx";
import Caldeirao from "./pages/caldeirao/Caldeirao.jsx";
import Direitos from "./pages/Direitos.jsx";

const DURACAO_TINTA = 1100;
const PAGINAS_COM_RETRATO = ["Home", "Sumario", "Sobre"];
const pastaImg = `${import.meta.env.BASE_URL}img/`;

function App() {
  const [animando, setAnimando] = useState(false);
  const [paginaAtiva, setPaginaAtiva] = useState("Home");
  const temporizador = useRef(null);
  const palco = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const navegarPara = (novaPagina) => {
    if (animando || novaPagina === paginaAtiva) return;
    setAnimando(true);
    temporizador.current = setTimeout(() => {
      setPaginaAtiva(novaPagina);
      setAnimando(false);
      window.scrollTo(0, 0);
      palco.current?.scrollTo(0, 0);
    }, DURACAO_TINTA);
  };

  const voltarAoSumario = () => navegarPara("Sumario");

  const renderizarPagina = () => {
    switch (paginaAtiva) {
      case "Sumario":
        return <Sumario aoNavegar={navegarPara} aoFechar={() => navegarPara("Home")} />;
      case "Sobre":
        return <Sobre aoVoltar={voltarAoSumario} />;
      case "Livro":
        return <Livro aoVoltar={voltarAoSumario} />;
      case "Estoque":
        return <Estoque aoVoltar={voltarAoSumario} />;
      case "Feiticos":
        return <Feiticos aoVoltar={voltarAoSumario} />;
      case "Penseira":
        return <Penseira aoVoltar={voltarAoSumario} />;
      case "Caldeirao":
        return <Caldeirao aoVoltar={voltarAoSumario} />;
      default:
        return <Home aoDesvendar={() => navegarPara("Sumario")} />;
    }
  };

  const comRetrato = PAGINAS_COM_RETRATO.includes(paginaAtiva);

  return (
    <main ref={palco} className={`container ${comRetrato ? "" : "container-rolavel"}`}>
      <div className={`ink-splash-overlay ${animando ? "active" : ""}`} aria-hidden="true" />
      <div className="magic-particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
      </div>

      {comRetrato ? (
        <div className="content">
          <div className="image-container">
            <img
              src={`${pastaImg}fotosnape-1024.webp`}
              srcSet={`${pastaImg}fotosnape-720.webp 720w, ${pastaImg}fotosnape-1024.webp 1024w`}
              sizes="(max-width: 860px) 100vw, 50vw"
              width="1024"
              height="1024"
              fetchPriority="high"
              decoding="async"
              alt="Severus Snape, o Príncipe Mestiço"
            />
            <div className="image-overlay" />
          </div>
          <div className="text" key={paginaAtiva}>
            {renderizarPagina()}
          </div>
        </div>
      ) : (
        <div className="pagina-cheia" key={paginaAtiva}>
          {renderizarPagina()}
          <Direitos />
        </div>
      )}
    </main>
  );
}

export default App;
