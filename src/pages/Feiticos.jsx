import React from 'react';

function Feiticos({ aoVoltar }) {
  return (
    <div className="mensagem-secreta">
      <h2>Feitiços</h2>
      <button className="back-button" onClick={aoVoltar}>Voltar</button>
    </div>
  );
}

export default Feiticos;