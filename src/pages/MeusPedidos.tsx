import { EstadoVazio } from '../components/EstadoVazio';
import { useApp } from '../estado';
import { formatarMoeda } from '../lib/formatar';
import { ROTULO_STATUS, statusNoMomento } from '../lib/pedido';
import { link } from '../lib/rotas';
import { useAgora } from './Pedido';

const data = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export function MeusPedidos() {
  const { pedidos } = useApp();
  const agora = useAgora(5000);
  return (
    <>
      <h1 tabIndex={-1} className="titulo-pagina">Meus pedidos</h1>
      {pedidos.length === 0 ? (
        <EstadoVazio emoji="🧾" titulo="Você ainda não fez pedidos" acao={<a href={link.inicio()} className="botao-primario">Ver restaurantes</a>}>
          Quando fizer o primeiro, ele aparece aqui com o acompanhamento. Os pedidos ficam salvos apenas neste navegador.
        </EstadoVazio>
      ) : (
        <ul className="lista-pedidos">
          {pedidos.map((p) => {
            const status = statusNoMomento(p.criadoEm, agora);
            return (
              <li key={p.id}>
                <a href={link.pedido(p.id)} className="card-pedido">
                  <span className="linha-emoji" aria-hidden="true">{p.restauranteEmoji}</span>
                  <span className="card-pedido-info">
                    <strong>{p.restauranteNome}</strong>
                    <small className="texto-suave">
                      {data.format(p.criadoEm)} · {p.linhas.reduce((s, l) => s + l.quantidade, 0)} itens · {formatarMoeda(p.totais.total)}
                    </small>
                  </span>
                  <span className={`status-pill status-${status}`}>{ROTULO_STATUS[status]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
