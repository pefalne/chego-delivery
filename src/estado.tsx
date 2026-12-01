import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { CHAVES, gravar, ler } from './lib/armazenamento';
import { chaveLinha } from './lib/sacola';
import type { Pedido } from './lib/pedido';
import type { LinhaSacola, Opcional, Sacola } from './lib/tipos';

const SACOLA_VAZIA: Sacola = { restauranteId: null, linhas: [], cupom: '' };

type Acao =
  | { tipo: 'adicionar'; restauranteId: string; linha: Omit<LinhaSacola, 'chave'> }
  | { tipo: 'quantidade'; chave: string; quantidade: number }
  | { tipo: 'remover'; chave: string }
  | { tipo: 'cupom'; codigo: string }
  | { tipo: 'limpar' };

export function reducerSacola(estado: Sacola, acao: Acao): Sacola {
  switch (acao.tipo) {
    case 'adicionar': {
      const base = estado.restauranteId === acao.restauranteId ? estado : { ...SACOLA_VAZIA, restauranteId: acao.restauranteId };
      const chave = chaveLinha(acao.linha.itemId, acao.linha.opcionais, acao.linha.observacao);
      const existente = base.linhas.find((l) => l.chave === chave);
      const linhas = existente
        ? base.linhas.map((l) => (l.chave === chave ? { ...l, quantidade: l.quantidade + acao.linha.quantidade } : l))
        : [...base.linhas, { ...acao.linha, chave }];
      return { ...base, linhas };
    }
    case 'quantidade': {
      if (acao.quantidade <= 0) return reducerSacola(estado, { tipo: 'remover', chave: acao.chave });
      return { ...estado, linhas: estado.linhas.map((l) => (l.chave === acao.chave ? { ...l, quantidade: Math.min(acao.quantidade, 99) } : l)) };
    }
    case 'remover': {
      const linhas = estado.linhas.filter((l) => l.chave !== acao.chave);
      return linhas.length ? { ...estado, linhas } : SACOLA_VAZIA;
    }
    case 'cupom':
      return { ...estado, cupom: acao.codigo.trim().toUpperCase() };
    case 'limpar':
      return SACOLA_VAZIA;
  }
}

function validarSacola(s: unknown): Sacola {
  if (s && typeof s === 'object' && Array.isArray((s as Sacola).linhas)) return s as Sacola;
  return SACOLA_VAZIA;
}

interface Contexto {
  sacola: Sacola;
  adicionar: (restauranteId: string, linha: Omit<LinhaSacola, 'chave'>) => void;
  mudarQuantidade: (chave: string, quantidade: number) => void;
  remover: (chave: string) => void;
  aplicarCupom: (codigo: string) => void;
  limpar: () => void;
  pedidos: Pedido[];
  salvarPedido: (p: Pedido) => void;
  aviso: string | null;
  avisar: (texto: string) => void;
}

const Ctx = createContext<Contexto | null>(null);

export function ProvedorApp({ children }: { children: ReactNode }) {
  const [sacola, despachar] = useReducer(reducerSacola, undefined, () => validarSacola(ler(CHAVES.sacola, SACOLA_VAZIA)));
  const [pedidos, setPedidos] = useState<Pedido[]>(() => {
    const p = ler<Pedido[]>(CHAVES.pedidos, []);
    return Array.isArray(p) ? p : [];
  });
  const [aviso, setAviso] = useState<string | null>(null);

  useEffect(() => {
    gravar(CHAVES.sacola, sacola);
  }, [sacola]);

  useEffect(() => {
    if (!aviso) return;
    const t = window.setTimeout(() => setAviso(null), 2800);
    return () => window.clearTimeout(t);
  }, [aviso]);

  const salvarPedido = useCallback((p: Pedido) => {
    setPedidos((atual) => {
      const nova = [p, ...atual].slice(0, 30);
      gravar(CHAVES.pedidos, nova);
      return nova;
    });
  }, []);

  const valor = useMemo<Contexto>(
    () => ({
      sacola,
      adicionar: (restauranteId, linha) => despachar({ tipo: 'adicionar', restauranteId, linha }),
      mudarQuantidade: (chave, quantidade) => despachar({ tipo: 'quantidade', chave, quantidade }),
      remover: (chave) => despachar({ tipo: 'remover', chave }),
      aplicarCupom: (codigo) => despachar({ tipo: 'cupom', codigo }),
      limpar: () => despachar({ tipo: 'limpar' }),
      pedidos,
      salvarPedido,
      aviso,
      avisar: setAviso,
    }),
    [sacola, pedidos, salvarPedido, aviso],
  );

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useApp(): Contexto {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp fora do ProvedorApp');
  return c;
}

export type { Opcional };
