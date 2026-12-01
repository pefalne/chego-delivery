import { useMemo, useState } from 'react';
import { CardRestaurante } from '../components/CardRestaurante';
import { EstadoVazio } from '../components/EstadoVazio';
import { IconeBusca, IconePino } from '../components/Icones';
import { CATEGORIAS, RESTAURANTES, filtrarRestaurantes } from '../data/restaurantes';

type FiltroCidade = 'todas' | 'Caruaru' | 'Recife';

export function Inicio() {
  const [termo, setTermo] = useState('');
  const [categoria, setCategoria] = useState('todos');
  const [cidade, setCidade] = useState<FiltroCidade>('todas');

  const lista = useMemo(() => {
    const base = cidade === 'todas' ? RESTAURANTES : RESTAURANTES.filter((r) => r.cidade === cidade);
    return filtrarRestaurantes(base, termo, categoria);
  }, [termo, categoria, cidade]);

  function limparFiltros() {
    setTermo('');
    setCategoria('todos');
    setCidade('todas');
  }

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <p className="hero-local">
            <IconePino />
            <label htmlFor="cidade" className="visualmente-oculto">Cidade de entrega</label>
            <select id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value as FiltroCidade)}>
              <option value="todas">Caruaru e Recife</option>
              <option value="Caruaru">Caruaru</option>
              <option value="Recife">Recife</option>
            </select>
          </p>
          <h1 tabIndex={-1}>
            Bateu a fome? <span className="destaque">Chegô.</span>
          </h1>
          <p className="hero-sub">Comida do Agreste e da capital, do fogão de quem faz direto pra sua mesa.</p>
          <form role="search" className="busca" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="busca" className="visualmente-oculto">Buscar restaurante ou prato</label>
            <IconeBusca />
            <input
              id="busca"
              type="search"
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="Cuscuz, pizza, açaí, bairro…"
              autoComplete="off"
            />
          </form>
        </div>
        <svg className="hero-arte" viewBox="0 0 200 160" aria-hidden="true" focusable="false">
          <circle cx="150" cy="40" r="22" fill="var(--milho)" />
          <ellipse cx="100" cy="132" rx="96" ry="26" fill="var(--anil-claro)" />
          <path d="M40 112V70M40 82c-10 0-12-12-12-18M40 90c10 0 12-10 12-16" stroke="var(--mandacaru)" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M70 100h70a35 35 0 0 1-70 0z" fill="var(--caju)" />
          <path d="M64 100h82" stroke="var(--caju)" strokeWidth="5" strokeLinecap="round" />
          <path className="vapor" d="M95 90c0-6 6-6 6-14M110 90c0-6 6-6 6-14" stroke="var(--papel)" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </section>

      <section aria-labelledby="titulo-categorias" className="secao">
        <h2 id="titulo-categorias" className="visualmente-oculto">Categorias</h2>
        <ul className="categorias">
          {CATEGORIAS.map((c) => (
            <li key={c.id}>
              <button type="button" className="chip" aria-pressed={categoria === c.id} onClick={() => setCategoria(c.id)}>
                <span aria-hidden="true">{c.emoji}</span> {c.nome}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titulo-lista" className="secao">
        <div className="secao-topo">
          <h2 id="titulo-lista">Restaurantes</h2>
          <p className="texto-suave" aria-live="polite">
            {lista.length} {lista.length === 1 ? 'encontrado' : 'encontrados'}
          </p>
        </div>
        {lista.length ? (
          <ul className="grade-restaurantes">
            {lista.map((r) => (
              <CardRestaurante key={r.id} r={r} />
            ))}
          </ul>
        ) : (
          <EstadoVazio
            emoji="🔎"
            titulo="Nada por aqui"
            acao={<button type="button" className="botao-secundario" onClick={limparFiltros}>Limpar busca e filtros</button>}
          >
            Não achamos restaurante para “{termo || 'esse filtro'}”. Tente outro prato, outro bairro ou mude a cidade.
          </EstadoVazio>
        )}
      </section>
    </>
  );
}
