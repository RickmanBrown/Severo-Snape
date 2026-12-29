import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// No site publicado, quem chegar por http:// é levado para https://.
// Endereços locais (o próprio computador e a rede de casa) ficam de fora, para testes.
const enderecoLocal = /^(localhost|127\.|\[::1\]|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;
if (import.meta.env.PROD && location.protocol === "http:" && !enderecoLocal.test(location.hostname)) {
  location.replace(`https://${location.host}${location.pathname}${location.search}${location.hash}`);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
