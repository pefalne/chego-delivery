import type { Centavos, LinhaSacola, Opcional } from './tipos';

export interface Cupom {
  codigo: string;
  descricao: string;
  tipo: 'percentual' | 'fixo' | 'frete';
  valor: number; // percentual (0–100) ou centavos
  minimo: Centavos;
  teto?: Centavos;
}

export const CUPONS: Cupom[] = [
  { codigo: 'CHEGO10', descricao: '10% de desconto (até R$ 15,00)', tipo: 'percentual', valor: 10, minimo: 0, teto: 1500 },
  { codigo: 'CARUARU5', descricao: 'R$ 5,00 off em pedidos acima de R$ 30,00', tipo: 'fixo', valor: 500, minimo: 3000 },
  { codigo: 'FRETEGRATIS', descricao: 'Entrega grátis em pedidos acima de R$ 40,00', tipo: 'frete', valor: 0, minimo: 4000 },
];

export function normalizarCupom(codigo: string): string {
  return codigo.trim().toUpperCase();
}

export function precoUnitario(linha: Pick<LinhaSacola, 'precoBase' | 'opcionais'>): Centavos {
  return linha.precoBase + linha.opcionais.reduce((soma, o) => soma + o.preco, 0);
}

export function totalLinha(linha: Pick<LinhaSacola, 'precoBase' | 'opcionais' | 'quantidade'>): Centavos {
  return precoUnitario(linha) * linha.quantidade;
}

export function calcularSubtotal(linhas: LinhaSacola[]): Centavos {
  return linhas.reduce((soma, l) => soma + totalLinha(l), 0);
}

export function contarItens(linhas: LinhaSacola[]): number {
  return linhas.reduce((soma, l) => soma + l.quantidade, 0);
}

/** Chave estável: mesmo item + mesmos opcionais + mesma observação = mesma linha. */
export function chaveLinha(itemId: string, opcionais: Opcional[], observacao: string): string {
  const ids = opcionais.map((o) => o.id).sort().join(',');
  return `${itemId}|${ids}|${observacao.trim().toLowerCase()}`;
}

export interface Totais {
  subtotal: Centavos;
  desconto: Centavos;
  taxaEntrega: Centavos;
  total: Centavos;
  cupomAplicado: Cupom | null;
  mensagemCupom: string | null;
  faltaParaMinimo: Centavos;
}

export function calcularTotais(
  linhas: LinhaSacola[],
  taxaEntregaBase: Centavos,
  codigoCupom = '',
  pedidoMinimo: Centavos = 0,
): Totais {
  const subtotal = calcularSubtotal(linhas);
  let desconto = 0;
  let taxaEntrega = linhas.length ? taxaEntregaBase : 0;
  let cupomAplicado: Cupom | null = null;
  let mensagemCupom: string | null = null;

  const codigo = normalizarCupom(codigoCupom);
  if (codigo) {
    const cupom = CUPONS.find((c) => c.codigo === codigo);
    if (!cupom) {
      mensagemCupom = 'Cupom não encontrado.';
    } else if (subtotal < cupom.minimo) {
      mensagemCupom = `Este cupom vale para pedidos a partir de R$ ${(cupom.minimo / 100).toFixed(2).replace('.', ',')}.`;
    } else {
      cupomAplicado = cupom;
      if (cupom.tipo === 'percentual') {
        desconto = Math.round((subtotal * cupom.valor) / 100);
        if (cupom.teto !== undefined) desconto = Math.min(desconto, cupom.teto);
      } else if (cupom.tipo === 'fixo') {
        desconto = Math.min(cupom.valor, subtotal);
      } else {
        taxaEntrega = 0;
      }
    }
  }

  return {
    subtotal,
    desconto,
    taxaEntrega,
    total: Math.max(0, subtotal - desconto + taxaEntrega),
    cupomAplicado,
    mensagemCupom,
    faltaParaMinimo: Math.max(0, pedidoMinimo - subtotal),
  };
}
