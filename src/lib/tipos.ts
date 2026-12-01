/** Valores monetários sempre em centavos (inteiros) para evitar erro de ponto flutuante. */
export type Centavos = number;

export interface Opcional {
  id: string;
  nome: string;
  preco: Centavos;
}

export interface ItemCardapio {
  id: string;
  nome: string;
  descricao: string;
  preco: Centavos;
  emoji: string;
  opcionais?: Opcional[];
  destaque?: boolean;
}

export interface SecaoCardapio {
  titulo: string;
  itens: ItemCardapio[];
}

export type Cidade = 'Caruaru' | 'Recife';

export interface Restaurante {
  id: string;
  nome: string;
  categoria: string;
  cidade: Cidade;
  bairro: string;
  emoji: string;
  cor: string;
  nota: number;
  avaliacoes: number;
  tempoMin: number;
  tempoMax: number;
  taxaEntrega: Centavos;
  pedidoMinimo: Centavos;
  descricao: string;
  secoes: SecaoCardapio[];
}

export interface LinhaSacola {
  chave: string;
  itemId: string;
  nome: string;
  emoji: string;
  precoBase: Centavos;
  opcionais: Opcional[];
  observacao: string;
  quantidade: number;
}

export interface Sacola {
  restauranteId: string | null;
  linhas: LinhaSacola[];
  cupom: string;
}

export type FormaPagamento = 'pix' | 'cartao' | 'dinheiro';

export interface Endereco {
  rua: string;
  numero: string;
  bairro: string;
  cidade: Cidade;
  complemento: string;
  referencia: string;
}
