/**
 * Gerador de "Pix copia e cola" (BR Code / EMV MPM) para DEMONSTRAÇÃO.
 * A chave usada no app é fictícia: o código tem formato válido, mas não paga nada a ninguém.
 */

/** CRC16-CCITT (polinômio 0x1021, valor inicial 0xFFFF), exigido pelo campo 63 do BR Code. */
export function crc16(texto: string): string {
  let crc = 0xffff;
  const bytes = new TextEncoder().encode(texto);
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function campo(id: string, valor: string): string {
  const tamanho = new TextEncoder().encode(valor).length;
  if (tamanho > 99) throw new Error(`Campo ${id} passa de 99 caracteres.`);
  return `${id}${String(tamanho).padStart(2, '0')}${valor}`;
}

/** Remove acentos e caracteres fora do conjunto aceito, e corta no limite do campo. */
export function limparTexto(texto: string, limite: number): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, '')
    .trim()
    .toUpperCase()
    .slice(0, limite);
}

export interface DadosPix {
  chave: string;
  nome: string;
  cidade: string;
  valorCentavos?: number;
  txid?: string;
}

export function gerarPayloadPix({ chave, nome, cidade, valorCentavos, txid = '***' }: DadosPix): string {
  const contaRecebedor = campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', chave));
  const txidLimpo = txid === '***' ? txid : txid.replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***';
  let payload =
    campo('00', '01') +
    contaRecebedor +
    campo('52', '0000') +
    campo('53', '986') +
    (valorCentavos && valorCentavos > 0 ? campo('54', (valorCentavos / 100).toFixed(2)) : '') +
    campo('58', 'BR') +
    campo('59', limparTexto(nome, 25)) +
    campo('60', limparTexto(cidade, 15)) +
    campo('62', campo('05', txidLimpo));
  payload += '6304';
  return payload + crc16(payload);
}

/** Confere se o CRC no fim do payload bate com o conteúdo. */
export function validarPayloadPix(payload: string): boolean {
  if (payload.length < 8 || payload.slice(-8, -4) !== '6304') return false;
  return crc16(payload.slice(0, -4)) === payload.slice(-4).toUpperCase();
}

export const CHAVE_DEMO = 'demonstracao@chego.example';
