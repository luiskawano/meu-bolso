import { parseCurrency, toISODate } from './format';

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function validateTransaction({ descricao, valor, tipo, data }) {
  if (!descricao?.trim()) return 'Informe a descrição.';

  const numero = parseCurrency(valor);
  if (!Number.isFinite(numero) || numero <= 0) return 'Informe um valor válido.';

  if (!['receita', 'despesa'].includes(tipo)) return 'Escolha se é receita ou despesa.';

  if (!toISODate(data)) return 'Data inválida. Use o formato DD/MM/AAAA.';

  return null;
}
