import { describe, expect, it } from 'vitest';
import { reducerSacola } from './estado';

const vazia = { restauranteId: null, linhas: [], cupom: '' };
const linha = { itemId: 'a', nome: 'A', emoji: '🍽️', precoBase: 1000, opcionais: [], observacao: '', quantidade: 1 };

describe('reducer da sacola', () => {
  it('agrupa itens iguais e separa itens com opcionais diferentes', () => {
    let s = reducerSacola(vazia, { tipo: 'adicionar', restauranteId: 'r1', linha });
    s = reducerSacola(s, { tipo: 'adicionar', restauranteId: 'r1', linha });
    s = reducerSacola(s, { tipo: 'adicionar', restauranteId: 'r1', linha: { ...linha, opcionais: [{ id: 'q', nome: 'Q', preco: 100 }] } });
    expect(s.linhas).toHaveLength(2);
    expect(s.linhas[0].quantidade).toBe(2);
  });

  it('trocar de restaurante começa uma sacola nova', () => {
    let s = reducerSacola(vazia, { tipo: 'adicionar', restauranteId: 'r1', linha });
    s = reducerSacola(s, { tipo: 'cupom', codigo: 'chego10' });
    s = reducerSacola(s, { tipo: 'adicionar', restauranteId: 'r2', linha });
    expect(s.restauranteId).toBe('r2');
    expect(s.linhas).toHaveLength(1);
    expect(s.cupom).toBe('');
  });

  it('quantidade zero remove e sacola vazia volta ao estado inicial', () => {
    let s = reducerSacola(vazia, { tipo: 'adicionar', restauranteId: 'r1', linha });
    s = reducerSacola(s, { tipo: 'quantidade', chave: s.linhas[0].chave, quantidade: 0 });
    expect(s).toEqual(vazia);
  });
});
