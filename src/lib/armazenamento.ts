/** Acesso ao localStorage que nunca derruba o app (modo privado, cota cheia, JSON corrompido). */
export function ler<T>(chave: string, padrao: T): T {
  try {
    const bruto = window.localStorage.getItem(chave);
    return bruto ? (JSON.parse(bruto) as T) : padrao;
  } catch {
    return padrao;
  }
}

export function gravar<T>(chave: string, valor: T): boolean {
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

export const CHAVES = {
  sacola: 'chego:sacola',
  pedidos: 'chego:pedidos',
  endereco: 'chego:endereco',
} as const;
