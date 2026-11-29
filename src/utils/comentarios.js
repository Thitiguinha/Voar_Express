const chave = (id) => `comentarios:${id}`;

export function lerLocais(id) {
  try {
    const dados = JSON.parse(localStorage.getItem(chave(id)));
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

export function salvarLocais(id, lista) {
  try {
    localStorage.setItem(chave(id), JSON.stringify(lista));
  } catch {
    /* armazenamento indisponível: ignora */
  }
}

// Junta duas listas sem duplicar (pelo id) e ordena por data
export function mesclar(a = [], b = []) {
  const mapa = new Map();
  [...a, ...b].forEach((c) => mapa.set(c.id, c));
  return [...mapa.values()].sort((x, y) => new Date(x.data) - new Date(y.data));
}
