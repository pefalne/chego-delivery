import { formatarTaxa } from '../lib/formatar';
import { link } from '../lib/rotas';
import type { Restaurante } from '../lib/tipos';
import { IconeEstrela } from './Icones';

export function Capa({ r, grande = false }: { r: Restaurante; grande?: boolean }) {
  return (
    <div className={`capa ${grande ? 'capa-grande' : ''}`} style={{ ['--cor-capa' as string]: r.cor }} aria-hidden="true">
      <svg className="capa-padrao" viewBox="0 0 120 60" preserveAspectRatio="none">
        <path d="M0 40 Q15 30 30 40 T60 40 T90 40 T120 40 V60 H0z" fill="rgba(255,255,255,.18)" />
        <path d="M0 48 Q15 38 30 48 T60 48 T90 48 T120 48 V60 H0z" fill="rgba(255,255,255,.14)" />
        <circle cx="100" cy="14" r="8" fill="rgba(255,255,255,.22)" />
      </svg>
      <span className="capa-emoji">{r.emoji}</span>
    </div>
  );
}

export function CardRestaurante({ r }: { r: Restaurante }) {
  return (
    <li>
      <a href={link.restaurante(r.id)} className="card-restaurante">
        <Capa r={r} />
        <div className="card-corpo">
          <h3>{r.nome}</h3>
          <p className="card-meta">
            <span className="nota"><IconeEstrela /> {r.nota.toFixed(1).replace('.', ',')}</span>
            <span aria-hidden="true">·</span>
            <span>{r.bairro}, {r.cidade}</span>
          </p>
          <p className="card-meta">
            <span>{r.tempoMin}–{r.tempoMax} min</span>
            <span aria-hidden="true">·</span>
            <span className={r.taxaEntrega === 0 ? 'gratis' : ''}>Entrega {r.taxaEntrega === 0 ? 'grátis' : formatarTaxa(r.taxaEntrega)}</span>
          </p>
        </div>
      </a>
    </li>
  );
}
