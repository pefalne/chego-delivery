import { useState } from 'react';
import { buscarRestaurante } from '../data/restaurantes';
import { useApp } from '../estado';
import { formatarMoeda, formatarTaxa } from '../lib/formatar';
import { calcularTotais, CUPONS, precoUnitario } from '../lib/sacola';
import { link } from '../lib/rotas';
import { Contador } from './Contador';

export function useTotais() {
  const { sacola } = useApp();
  const r = sacola.restauranteId ? buscarRestaurante(sacola.restauranteId) : undefined;
  return { restaurante: r, totais: calcularTotais(sacola.linhas, r?.taxaEntrega ?? 0, sacola.cupom, r?.pedidoMinimo ?? 0) };
}

export function LinhasTotais() {
  const { totais } = useTotais();
  return (
    <dl className="totais">
      <div><dt>Subtotal</dt><dd>{formatarMoeda(totais.subtotal)}</dd></div>
      {totais.desconto > 0 && (
        <div className="desconto"><dt>Desconto ({totais.cupomAplicado?.codigo})</dt><dd>− {formatarMoeda(totais.desconto)}</dd></div>
      )}
      <div><dt>Taxa de entrega</dt><dd className={totais.taxaEntrega === 0 ? 'gratis' : ''}>{formatarTaxa(totais.taxaEntrega)}</dd></div>
      <div className="total"><dt>Total</dt><dd>{formatarMoeda(totais.total)}</dd></div>
    </dl>
  );
}

export function FormCupom() {
  const { sacola, aplicarCupom } = useApp();
  const { totais } = useTotais();
  const [texto, setTexto] = useState(sacola.cupom);
  return (
    <div className="cupom">
      <form
        className="cupom-form"
        onSubmit={(e) => {
          e.preventDefault();
          aplicarCupom(texto);
        }}
      >
        <label htmlFor="cupom" className="visualmente-oculto">Código do cupom</label>
        <input id="cupom" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Tem cupom?" autoComplete="off" />
        <button type="submit" className="botao-secundario">Aplicar</button>
        {sacola.cupom && (
          <button type="button" className="botao-texto" onClick={() => { setTexto(''); aplicarCupom(''); }}>
            Remover
          </button>
        )}
      </form>
      <p aria-live="polite" className={totais.cupomAplicado ? 'cupom-ok' : 'cupom-erro'}>
        {totais.cupomAplicado ? `Cupom ${totais.cupomAplicado.codigo} aplicado: ${totais.cupomAplicado.descricao}.` : totais.mensagemCupom}
      </p>
      <details className="cupons-demo">
        <summary>Ver cupons de exemplo</summary>
        <ul>
          {CUPONS.map((c) => (
            <li key={c.codigo}>
              <button type="button" className="botao-texto" onClick={() => { setTexto(c.codigo); aplicarCupom(c.codigo); }}>
                {c.codigo}
              </button>{' '}
              <span className="texto-suave">{c.descricao}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export function ListaLinhas() {
  const { sacola, mudarQuantidade } = useApp();
  return (
    <ul className="linhas-sacola">
      {sacola.linhas.map((l) => (
        <li key={l.chave} className="linha-sacola">
          <span className="linha-emoji" aria-hidden="true">{l.emoji}</span>
          <div className="linha-info">
            <strong>{l.nome}</strong>
            {l.opcionais.length > 0 && <small>+ {l.opcionais.map((o) => o.nome).join(', ')}</small>}
            {l.observacao && <small className="obs">“{l.observacao}”</small>}
            <span className="linha-preco">{formatarMoeda(precoUnitario(l) * l.quantidade)}</span>
          </div>
          <Contador valor={l.quantidade} aoMudar={(n) => mudarQuantidade(l.chave, n)} rotulo={l.nome} lixeiraNoUm />
        </li>
      ))}
    </ul>
  );
}

/** Versão compacta usada na lateral da página do restaurante (computador). */
export function SacolaLateral() {
  const { sacola } = useApp();
  const { restaurante, totais } = useTotais();
  if (!sacola.linhas.length) {
    return (
      <aside className="sacola-lateral" aria-label="Sua sacola">
        <h2>Sua sacola</h2>
        <p className="texto-suave">Está vazia por enquanto. Escolha um prato no cardápio para começar.</p>
      </aside>
    );
  }
  return (
    <aside className="sacola-lateral" aria-label="Sua sacola">
      <h2>Sua sacola</h2>
      <p className="texto-suave">de {restaurante?.nome}</p>
      <ListaLinhas />
      <LinhasTotais />
      <a href={link.sacola()} className="botao-primario largura-total">Ver sacola · {formatarMoeda(totais.total)}</a>
    </aside>
  );
}
