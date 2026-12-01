import { describe, expect, it } from 'vitest';
import { calcularSubtotal, calcularTotais, chaveLinha, contarItens, precoUnitario, totalLinha } from './sacola';
import type { LinhaSacola } from './tipos';

const linha = (parcial: Partial<LinhaSacola>): LinhaSacola => ({
  chave: 'x',
  itemId: 'x',
  nome: 'Item',
  emoji: '🍽️',
  precoBase: 1000,
  opcionais: [],
  observacao: '',
  quantidade: 1,
  ...parcial,
});

describe('sacola', () => {
  it('soma opcionais no preço unitário e multiplica pela quantidade', () => {
    const l = linha({ precoBase: 2490, quantidade: 3, opcionais: [{ id: 'q', nome: 'Queijo', preco: 400 }, { id: 'b', nome: 'Bacon', preco: 550 }] });
    expect(precoUnitario(l)).toBe(3440);
    expect(totalLinha(l)).toBe(10320);
  });

  it('calcula subtotal e quantidade de itens', () => {
    const linhas = [linha({ precoBase: 1000, quantidade: 2 }), linha({ precoBase: 1550, quantidade: 1 })];
    expect(calcularSubtotal(linhas)).toBe(3550);
    expect(contarItens(linhas)).toBe(3);
  });

  it('sem cupom: total = subtotal + taxa', () => {
    const t = calcularTotais([linha({ precoBase: 3000 })], 599);
    expect(t).toMatchObject({ subtotal: 3000, desconto: 0, taxaEntrega: 599, total: 3599, cupomAplicado: null });
  });

  it('sacola vazia não cobra taxa', () => {
    expect(calcularTotais([], 599).total).toBe(0);
  });

  it('cupom percentual respeita o teto', () => {
    expect(calcularTotais([linha({ precoBase: 5000 })], 0, 'chego10').desconto).toBe(500);
    expect(calcularTotais([linha({ precoBase: 30000 })], 0, 'CHEGO10').desconto).toBe(1500);
  });

  it('cupom fixo exige valor mínimo', () => {
    const abaixo = calcularTotais([linha({ precoBase: 2000 })], 500, 'CARUARU5');
    expect(abaixo.desconto).toBe(0);
    expect(abaixo.mensagemCupom).toMatch(/a partir de R\$ 30,00/);
    const acima = calcularTotais([linha({ precoBase: 3000 })], 500, ' caruaru5 ');
    expect(acima.desconto).toBe(500);
    expect(acima.total).toBe(3000);
  });

  it('cupom de frete zera a taxa', () => {
    const t = calcularTotais([linha({ precoBase: 4500 })], 799, 'FRETEGRATIS');
    expect(t.taxaEntrega).toBe(0);
    expect(t.total).toBe(4500);
  });

  it('cupom inexistente gera mensagem e não altera total', () => {
    const t = calcularTotais([linha({ precoBase: 1000 })], 300, 'NAOEXISTE');
    expect(t.mensagemCupom).toBe('Cupom não encontrado.');
    expect(t.total).toBe(1300);
  });

  it('informa quanto falta para o pedido mínimo', () => {
    expect(calcularTotais([linha({ precoBase: 1500 })], 0, '', 2000).faltaParaMinimo).toBe(500);
  });

  it('chave da linha ignora ordem dos opcionais', () => {
    const a = chaveLinha('i', [{ id: 'b', nome: '', preco: 0 }, { id: 'a', nome: '', preco: 0 }], 'Sem cebola');
    const b = chaveLinha('i', [{ id: 'a', nome: '', preco: 0 }, { id: 'b', nome: '', preco: 0 }], ' sem cebola ');
    expect(a).toBe(b);
  });
});
