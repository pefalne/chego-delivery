import { describe, expect, it } from 'vitest';
import { ETAPAS, INICIO_ETAPA_SEG, gerarIdPedido, proximoStatus, segundosParaProxima, statusNoMomento } from './pedido';

describe('status do pedido', () => {
  it('segue a ordem confirmado → preparando → saiu → entregue', () => {
    expect(ETAPAS).toEqual(['confirmado', 'preparando', 'saiu', 'entregue']);
    expect(proximoStatus('confirmado')).toBe('preparando');
    expect(proximoStatus('preparando')).toBe('saiu');
    expect(proximoStatus('saiu')).toBe('entregue');
  });

  it('entregue é a última etapa', () => {
    expect(proximoStatus('entregue')).toBe('entregue');
  });

  it('calcula a etapa pelo tempo decorrido', () => {
    const t0 = 1_000_000;
    expect(statusNoMomento(t0, t0)).toBe('confirmado');
    expect(statusNoMomento(t0, t0 + INICIO_ETAPA_SEG.preparando * 1000)).toBe('preparando');
    expect(statusNoMomento(t0, t0 + INICIO_ETAPA_SEG.saiu * 1000 + 1)).toBe('saiu');
    expect(statusNoMomento(t0, t0 + 10 * 60 * 1000)).toBe('entregue');
  });

  it('relógio atrasado não volta etapa', () => {
    expect(statusNoMomento(5000, 1000)).toBe('confirmado');
  });

  it('conta os segundos até a próxima etapa', () => {
    const t0 = 0;
    expect(segundosParaProxima(t0, 5000)).toBe(INICIO_ETAPA_SEG.preparando - 5);
    expect(segundosParaProxima(t0, 999_999)).toBeNull();
  });

  it('gera id curto e previsível com entradas fixas', () => {
    const id = gerarIdPedido(1_700_000_000_000, 0.5);
    expect(id).toMatch(/^CH[0-9A-Z]{8}$/);
    expect(gerarIdPedido(1_700_000_000_000, 0.5)).toBe(id);
  });
});
