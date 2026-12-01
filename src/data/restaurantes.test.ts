import { describe, expect, it } from 'vitest';
import { RESTAURANTES, filtrarRestaurantes } from './restaurantes';

describe('dados de exemplo', () => {
  it('ids únicos e preços em centavos inteiros', () => {
    expect(new Set(RESTAURANTES.map((r) => r.id)).size).toBe(RESTAURANTES.length);
    for (const r of RESTAURANTES) {
      for (const i of r.secoes.flatMap((s) => s.itens)) expect(Number.isInteger(i.preco)).toBe(true);
    }
  });

  it('busca ignora acentos e encontra pelo nome do prato', () => {
    expect(filtrarRestaurantes(RESTAURANTES, 'acai', 'todos').map((r) => r.id)).toContain('acai-maracatu');
    expect(filtrarRestaurantes(RESTAURANTES, 'baião', 'todos').map((r) => r.id)).toEqual(['brasa-do-moura']);
  });

  it('filtra por categoria', () => {
    expect(filtrarRestaurantes(RESTAURANTES, '', 'pizza').every((r) => r.categoria === 'pizza')).toBe(true);
  });
});
