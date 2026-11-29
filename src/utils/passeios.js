export function numeroPreco(valor) {
  if (typeof valor === 'number') return valor;
  const texto = String(valor ?? '').replace(/[^\d,.]/g, '');
  if (!texto) return 0;
  const normalizado = texto.includes(',') ? texto.replace(/\./g, '').replace(',', '.') : texto;
  return Number(normalizado) || 0;
}
export const brl = valor => new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'}).format(numeroPreco(valor));
