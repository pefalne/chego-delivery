import { describe, expect, it } from 'vitest';
import { campo, crc16, gerarPayloadPix, limparTexto, validarPayloadPix } from './pix';

describe('CRC16-CCITT', () => {
  it('bate com o valor de verificação padrão ("123456789" → 29B1)', () => {
    expect(crc16('123456789')).toBe('29B1');
  });

  it('bate com o exemplo do manual do BR Code do Banco Central', () => {
    const exemplo =
      '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426655440000' +
      '5204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***6304';
    expect(crc16(exemplo)).toBe('1D3D');
  });
});

describe('payload Pix', () => {
  it('monta campos TLV com tamanho de 2 dígitos', () => {
    expect(campo('58', 'BR')).toBe('5802BR');
  });

  it('remove acentos e respeita limite', () => {
    expect(limparTexto('São João do Caruaru Feliz', 15)).toBe('SAO JOAO DO CAR');
  });

  it('gera payload válido com valor e txid', () => {
    const p = gerarPayloadPix({ chave: 'demo@exemplo.com', nome: 'Chegô Demonstração', cidade: 'Caruaru', valorCentavos: 4590, txid: 'CH-ABC 123' });
    expect(p.startsWith('000201')).toBe(true);
    expect(p).toContain('0014br.gov.bcb.pix');
    expect(p).toContain('540545.90');
    expect(p).toContain('5802BR');
    expect(p).toContain('6007CARUARU');
    expect(p).toContain('0508CHABC123');
    expect(validarPayloadPix(p)).toBe(true);
  });

  it('omite o campo 54 quando não há valor', () => {
    const p = gerarPayloadPix({ chave: 'x@y.z', nome: 'A', cidade: 'B' });
    expect(p).not.toMatch(/5303986540/);
    expect(validarPayloadPix(p)).toBe(true);
  });

  it('detecta payload adulterado', () => {
    const p = gerarPayloadPix({ chave: 'x@y.z', nome: 'A', cidade: 'B', valorCentavos: 1000 });
    expect(validarPayloadPix(p.replace('10.00', '99.00'))).toBe(false);
  });
});
