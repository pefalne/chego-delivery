import type { ReactNode } from 'react';

export function EstadoVazio({ emoji, titulo, children, acao }: { emoji: string; titulo: string; children: ReactNode; acao?: ReactNode }) {
  return (
    <div className="estado-vazio">
      <span className="estado-vazio-emoji" aria-hidden="true">{emoji}</span>
      <h2>{titulo}</h2>
      <p>{children}</p>
      {acao}
    </div>
  );
}
