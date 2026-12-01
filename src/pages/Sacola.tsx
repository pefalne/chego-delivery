import { EstadoVazio } from '../components/EstadoVazio';
import { FormCupom, LinhasTotais, ListaLinhas, useTotais } from '../components/ResumoSacola';
import { useApp } from '../estado';
import { formatarMoeda } from '../lib/formatar';
import { link } from '../lib/rotas';

export function PaginaSacola() {
  const { sacola, limpar } = useApp();
  const { restaurante, totais } = useTotais();

  if (!sacola.linhas.length || !restaurante) {
    return (
      <>
        <h1 tabIndex={-1} className="titulo-pagina">Sacola</h1>
        <EstadoVazio emoji="🛍️" titulo="Sua sacola está vazia" acao={<a href={link.inicio()} className="botao-primario">Escolher restaurante</a>}>
          Escolha um restaurante, toque num prato e ele aparece aqui. Dá pra ajustar quantidade e usar cupom antes de pagar.
        </EstadoVazio>
      </>
    );
  }

  const podeSeguir = totais.faltaParaMinimo === 0;

  return (
    <>
      <h1 tabIndex={-1} className="titulo-pagina">Sacola</h1>
      <div className="layout-duas-colunas">
        <section className="painel" aria-labelledby="t-itens">
          <div className="secao-topo">
            <h2 id="t-itens">
              <span aria-hidden="true">{restaurante.emoji}</span> {restaurante.nome}
            </h2>
            <button type="button" className="botao-texto" onClick={limpar}>Esvaziar</button>
          </div>
          <ListaLinhas />
          <a href={link.restaurante(restaurante.id)} className="botao-texto">+ Adicionar mais itens</a>
        </section>
        <section className="painel resumo" aria-labelledby="t-resumo">
          <h2 id="t-resumo">Resumo</h2>
          <FormCupom />
          <LinhasTotais />
          {!podeSeguir && (
            <p className="alerta" role="status">
              Faltam {formatarMoeda(totais.faltaParaMinimo)} para o pedido mínimo de {formatarMoeda(restaurante.pedidoMinimo)}.
            </p>
          )}
          {podeSeguir ? (
            <a href={link.checkout()} className="botao-primario largura-total">Continuar · {formatarMoeda(totais.total)}</a>
          ) : (
            <a href={link.restaurante(restaurante.id)} className="botao-secundario largura-total">Ver cardápio</a>
          )}
        </section>
      </div>
    </>
  );
}
