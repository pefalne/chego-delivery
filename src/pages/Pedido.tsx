import { useEffect, useState } from 'react';
import { EstadoVazio } from '../components/EstadoVazio';
import { useApp } from '../estado';
import { formatarMoeda, formatarTaxa } from '../lib/formatar';
import { DESCRICAO_STATUS, ETAPAS, ROTULO_STATUS, indiceStatus, segundosParaProxima, statusNoMomento } from '../lib/pedido';
import { precoUnitario } from '../lib/sacola';
import { link } from '../lib/rotas';

const NOME_PAGAMENTO = { pix: 'Pix', cartao: 'Cartão na entrega', dinheiro: 'Dinheiro' } as const;

export function useAgora(intervalo = 1000) {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setAgora(Date.now()), intervalo);
    return () => window.clearInterval(t);
  }, [intervalo]);
  return agora;
}

export function PaginaPedido({ id }: { id: string }) {
  const { pedidos } = useApp();
  const pedido = pedidos.find((p) => p.id === id);
  const agora = useAgora();
  const [copiado, setCopiado] = useState(false);

  if (!pedido) {
    return (
      <EstadoVazio emoji="📭" titulo="Pedido não encontrado" acao={<a href={link.pedidos()} className="botao-primario">Ver meus pedidos</a>}>
        Os pedidos ficam salvos só neste navegador. Se você limpou os dados ou abriu em outro aparelho, ele não aparece aqui.
      </EstadoVazio>
    );
  }

  const status = statusNoMomento(pedido.criadoEm, agora);
  const atual = indiceStatus(status);
  const faltam = segundosParaProxima(pedido.criadoEm, agora);

  async function copiar() {
    if (!pedido?.pixCopiaECola) return;
    try {
      await navigator.clipboard.writeText(pedido.pixCopiaECola);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      const campo = document.getElementById('pix-codigo') as HTMLTextAreaElement | null;
      campo?.select();
    }
  }

  return (
    <>
      <a href={link.pedidos()} className="link-voltar">‹ Meus pedidos</a>
      <h1 tabIndex={-1} className="titulo-pagina">
        Pedido <span className="codigo-pedido">#{pedido.id}</span>
      </h1>
      <div className="layout-duas-colunas">
        <section className="painel" aria-labelledby="t-acomp">
          <h2 id="t-acomp">
            <span aria-hidden="true">{pedido.restauranteEmoji}</span> {pedido.restauranteNome}
          </h2>
          <p className="status-atual" role="status" aria-live="polite">
            <strong>{ROTULO_STATUS[status]}</strong> · {DESCRICAO_STATUS[status]}
          </p>
          <ol className="linha-tempo">
            {ETAPAS.map((etapa, i) => (
              <li key={etapa} className={i < atual ? 'feito' : i === atual ? 'agora' : 'depois'} aria-current={i === atual ? 'step' : undefined}>
                <span className="marcador" aria-hidden="true" />
                <span className="etapa-nome">{ROTULO_STATUS[etapa]}</span>
                <span className="visualmente-oculto">{i < atual ? '(concluído)' : i === atual ? '(etapa atual)' : '(próxima)'}</span>
              </li>
            ))}
          </ol>
          {faltam !== null && <p className="texto-suave pequeno">Simulação acelerada: próxima etapa em cerca de {faltam} s.</p>}

          {pedido.pixCopiaECola && status === 'confirmado' && (
            <div className="pix">
              <h3>Pix copia e cola <span className="etiqueta">demonstração</span></h3>
              <p className="texto-suave pequeno">Formato BR Code válido (com CRC16), mas com chave fictícia. Não tente pagar.</p>
              <label htmlFor="pix-codigo" className="visualmente-oculto">Código Pix copia e cola</label>
              <textarea id="pix-codigo" readOnly value={pedido.pixCopiaECola} rows={4} onFocus={(e) => e.currentTarget.select()} />
              <button type="button" className="botao-secundario" onClick={copiar}>{copiado ? 'Copiado!' : 'Copiar código'}</button>
              <span className="visualmente-oculto" aria-live="polite">{copiado ? 'Código copiado' : ''}</span>
            </div>
          )}
          {status === 'entregue' && (
            <p className="sucesso">Pedido entregue. Obrigado por testar o Chegô!</p>
          )}
        </section>

        <section className="painel" aria-labelledby="t-detalhes">
          <h2 id="t-detalhes">Detalhes</h2>
          <ul className="resumo-itens">
            {pedido.linhas.map((l) => (
              <li key={l.chave}>
                <span>
                  {l.quantidade}× {l.nome}
                  {l.opcionais.length > 0 && <small> + {l.opcionais.map((o) => o.nome).join(', ')}</small>}
                  {l.observacao && <small className="obs"> “{l.observacao}”</small>}
                </span>
                <span>{formatarMoeda(precoUnitario(l) * l.quantidade)}</span>
              </li>
            ))}
          </ul>
          <dl className="totais">
            <div><dt>Subtotal</dt><dd>{formatarMoeda(pedido.totais.subtotal)}</dd></div>
            {pedido.totais.desconto > 0 && <div className="desconto"><dt>Desconto ({pedido.cupom})</dt><dd>− {formatarMoeda(pedido.totais.desconto)}</dd></div>}
            <div><dt>Taxa de entrega</dt><dd>{formatarTaxa(pedido.totais.taxaEntrega)}</dd></div>
            <div className="total"><dt>Total</dt><dd>{formatarMoeda(pedido.totais.total)}</dd></div>
          </dl>
          <p>
            <strong>Pagamento:</strong> {NOME_PAGAMENTO[pedido.pagamento]}
            {pedido.trocoPara !== null && ` · troco para ${formatarMoeda(pedido.trocoPara)} (${formatarMoeda(pedido.trocoPara - pedido.totais.total)} de troco)`}
          </p>
          <p>
            <strong>Entrega em:</strong> {pedido.endereco.rua}, {pedido.endereco.numero}
            {pedido.endereco.complemento && ` – ${pedido.endereco.complemento}`}, {pedido.endereco.bairro}, {pedido.endereco.cidade}
          </p>
        </section>
      </div>
    </>
  );
}
