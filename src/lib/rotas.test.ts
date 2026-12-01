import { describe, expect, it } from 'vitest';
import { lerRota } from './rotas';

describe('rotas com hash', () => {
  it('interpreta as rotas conhecidas', () => {
    expect(lerRota('')).toEqual({ nome: 'inicio' });
    expect(lerRota('#/')).toEqual({ nome: 'inicio' });
    expect(lerRota('#/restaurante/acai-maracatu')).toEqual({ nome: 'restaurante', id: 'acai-maracatu' });
    expect(lerRota('#/pedido/CH123')).toEqual({ nome: 'pedido', id: 'CH123' });
    expect(lerRota('#/sacola')).toEqual({ nome: 'sacola' });
    expect(lerRota('#/qualquer')).toEqual({ nome: 'naoEncontrada' });
  });
});
