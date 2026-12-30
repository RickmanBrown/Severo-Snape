export function lerDoNavegador(chave) {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

export function guardarNoNavegador(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
    return true;
  } catch {
    return false;
  }
}
