import type { Centavos, Endereco, FormaPagamento, LinhaSacola } from './tipos';
import type { Totais } from './sacola';

export const ETAPAS = ['confirmado', 'preparando', 'saiu', 'entregue'] as const;
export type StatusPedido = (typeof ETAPAS)[number];

export const ROTULO_STATUS: Record<StatusPedido, string> = {
  confirmado: 'Pedido confirmado',
  preparando: 'Preparando',
  saiu: 'Saiu para entrega',
  entregue: 'Entregue',
};

export const DESCRICAO_STATUS: Record<StatusPedido, string> = {
  confirmado: 'O restaurante recebeu seu pedido.',
  preparando: 'A cozinha já está trabalhando nele.',
  saiu: 'O entregador está a caminho.',
  entregue: 'Bom apetite!',
};

/** Segundos após a criação em que cada etapa começa (simulação acelerada). */
export const INICIO_ETAPA_SEG: Record<StatusPedido, number> = {
  confirmado: 0,
  preparando: 15,
  saiu: 40,
  entregue: 75,
};

export function proximoStatus(status: StatusPedido): StatusPedido {
  const i = ETAPAS.indexOf(status);
  return ETAPAS[Math.min(i + 1, ETAPAS.length - 1)];
}

export function indiceStatus(status: StatusPedido): number {
  return ETAPAS.indexOf(status);
}

export function statusNoMomento(criadoEm: number, agora: number): StatusPedido {
  const seg = Math.max(0, (agora - criadoEm) / 1000);
  let atual: StatusPedido = 'confirmado';
  for (const etapa of ETAPAS) {
    if (seg >= INICIO_ETAPA_SEG[etapa]) atual = etapa;
  }
  return atual;
}

/** Segundos até a próxima etapa; null quando já foi entregue. */
export function segundosParaProxima(criadoEm: number, agora: number): number | null {
  const atual = statusNoMomento(criadoEm, agora);
  if (atual === 'entregue') return null;
  const alvo = INICIO_ETAPA_SEG[proximoStatus(atual)];
  return Math.max(0, Math.ceil(alvo - (agora - criadoEm) / 1000));
}

export interface Pedido {
  id: string;
  criadoEm: number;
  restauranteId: string;
  restauranteNome: string;
  restauranteEmoji: string;
  linhas: LinhaSacola[];
  totais: Pick<Totais, 'subtotal' | 'desconto' | 'taxaEntrega' | 'total'>;
  cupom: string | null;
  endereco: Endereco;
  pagamento: FormaPagamento;
  trocoPara: Centavos | null;
  pixCopiaECola: string | null;
}

export function gerarIdPedido(agora = Date.now(), aleatorio = Math.random()): string {
  const sufixo = Math.floor(aleatorio * 46656).toString(36).toUpperCase().padStart(3, '0');
  return `CH${agora.toString(36).toUpperCase().slice(-5)}${sufixo}`;
}
