import type { Centavos } from './tipos';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarMoeda(valor: Centavos): string {
  return moeda.format(valor / 100);
}

export function formatarTaxa(valor: Centavos): string {
  return valor === 0 ? 'Grátis' : formatarMoeda(valor);
}

/** Converte "12,50" / "12.50" / "12" em centavos. Retorna null se inválido. */
export function lerValorEmReais(texto: string): Centavos | null {
  const limpo = texto.trim().replace(/\s|R\$/g, '').replace(/\./g, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(limpo)) return null;
  return Math.round(Number(limpo) * 100);
}
