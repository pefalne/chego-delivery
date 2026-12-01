import { useSyncExternalStore } from 'react';

export type Rota =
  | { nome: 'inicio' }
  | { nome: 'restaurante'; id: string }
  | { nome: 'sacola' }
  | { nome: 'checkout' }
  | { nome: 'pedido'; id: string }
  | { nome: 'pedidos' }
  | { nome: 'naoEncontrada' };

export function lerRota(hash: string): Rota {
  const partes = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [base, id] = partes;
  if (!base) return { nome: 'inicio' };
  if (base === 'restaurante' && id) return { nome: 'restaurante', id };
  if (base === 'sacola') return { nome: 'sacola' };
  if (base === 'checkout') return { nome: 'checkout' };
  if (base === 'pedido' && id) return { nome: 'pedido', id };
  if (base === 'pedidos') return { nome: 'pedidos' };
  return { nome: 'naoEncontrada' };
}

export const link = {
  inicio: () => '#/',
  restaurante: (id: string) => `#/restaurante/${encodeURIComponent(id)}`,
  sacola: () => '#/sacola',
  checkout: () => '#/checkout',
  pedido: (id: string) => `#/pedido/${encodeURIComponent(id)}`,
  pedidos: () => '#/pedidos',
};

export function navegar(destino: string) {
  window.location.hash = destino;
}

function assinar(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useHash(): string {
  return useSyncExternalStore(assinar, () => window.location.hash, () => '');
}
