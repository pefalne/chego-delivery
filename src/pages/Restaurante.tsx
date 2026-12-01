import { useState } from 'react';
import { Capa } from '../components/CardRestaurante';
import { EstadoVazio } from '../components/EstadoVazio';
import { IconeEstrela, IconeVoltar } from '../components/Icones';
import { ModalItem } from '../components/ModalItem';
import { SacolaLateral, useTotais } from '../components/ResumoSacola';
import { buscarRestaurante } from '../data/restaurantes';
import { useApp } from '../estado';
import { formatarMoeda, formatarTaxa } from '../lib/formatar';
import { contarItens } from '../lib/sacola';
import { link } from '../lib/rotas';
import type { ItemCardapio } from '../lib/tipos';

function idSecao(i: number) {
  return `secao-cardapio-${i}`;
}

export function PaginaRestaurante({ id }: { id: string }) {
  const r = buscarRestaurante(id);
  const { sacola, adicionar, avisar } = useApp();
  const { restaurante: daSacola, totais } = useTotais();
  const [aberto, setAberto] = useState<ItemCardapio | null>(null);

  if (!r) {
    return (
      <EstadoVazio emoji="🏚️" titulo="Restaurante não encontrado" acao={<a className="botao-primario" href={link.inicio()}>Ver restaurantes</a>}>
        Esse endereço não existe ou o restaurante saiu do ar. Volte para o início e escolha outro.
      </EstadoVazio>
    );
  }

  const avisoTroca =
    daSacola && daSacola.id !== r.id && sacola.linhas.length
      ? `Sua sacola tem itens de ${daSacola.nome}. Ao adicionar este, ela será esvaziada (um pedido por restaurante).`
      : null;
  const qtdAqui = sacola.restauranteId === r.id ? contarItens(sacola.linhas) : 0;

  return (
    <div className="layout-restaurante">
      <div>
        <a href={link.inicio()} className="link-voltar"><IconeVoltar /> Restaurantes</a>
        <Capa r={r} grande />
        <div className="restaurante-cabecalho">
          <h1 tabIndex={-1}>{r.nome}</h1>
          <p className="texto-suave">{r.descricao}</p>
          <ul className="restaurante-fatos">
            <li><span className="nota"><IconeEstrela /> {r.nota.toFixed(1).replace('.', ',')}</span> <span className="texto-suave">({r.avaliacoes.toLocaleString('pt-BR')} avaliações)</span></li>
            <li>{r.tempoMin}–{r.tempoMax} min</li>
            <li>Entrega: <span className={r.taxaEntrega === 0 ? 'gratis' : ''}>{formatarTaxa(r.taxaEntrega)}</span></li>
            <li>Mínimo: {formatarMoeda(r.pedidoMinimo)}</li>
            <li>{r.bairro}, {r.cidade}</li>
          </ul>
        </div>

        <nav aria-label="Seções do cardápio" className="nav-secoes">
          {r.secoes.map((s, i) => (
            <button
              key={s.titulo}
              type="button"
              className="chip"
              onClick={() => {
                const alvo = document.getElementById(idSecao(i));
                alvo?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                alvo?.focus({ preventScroll: true });
              }}
            >
              {s.titulo}
            </button>
          ))}
        </nav>

        {r.secoes.map((s, i) => (
          <section key={s.titulo} className="secao-cardapio" aria-labelledby={`${idSecao(i)}-t`}>
            <h2 id={`${idSecao(i)}-t`}>
              <span id={idSecao(i)} tabIndex={-1}>{s.titulo}</span>
            </h2>
            <ul className="lista-itens">
              {s.itens.map((item) => (
                <li key={item.id}>
                  <button type="button" className="item-cardapio" onClick={() => setAberto(item)} aria-haspopup="dialog">
                    <div className="item-texto">
                      <span className="item-nome">
                        {item.nome}
                        {item.destaque && <span className="etiqueta">Mais pedido</span>}
                      </span>
                      <span className="item-desc">{item.descricao}</span>
                      <span className="item-preco">{formatarMoeda(item.preco)}</span>
                    </div>
                    <span className="item-emoji" aria-hidden="true">{item.emoji}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="coluna-lateral">
        <SacolaLateral />
      </div>

      {qtdAqui > 0 && (
        <a href={link.sacola()} className="barra-sacola so-celular">
          <span className="barra-qtd">{qtdAqui}</span>
          <span>Ver sacola</span>
          <span>{formatarMoeda(totais.total)}</span>
        </a>
      )}

      <ModalItem
        item={aberto}
        avisoTroca={avisoTroca}
        aoFechar={() => setAberto(null)}
        aoAdicionar={({ opcionais, observacao, quantidade }) => {
          if (!aberto) return;
          adicionar(r.id, { itemId: aberto.id, nome: aberto.nome, emoji: aberto.emoji, precoBase: aberto.preco, opcionais, observacao, quantidade });
          avisar(`${quantidade}× ${aberto.nome} na sacola`);
        }}
      />
    </div>
  );
}
