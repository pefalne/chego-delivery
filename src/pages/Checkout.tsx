import { useState, type FormEvent } from 'react';
import { EstadoVazio } from '../components/EstadoVazio';
import { LinhasTotais, useTotais } from '../components/ResumoSacola';
import { useApp } from '../estado';
import { CHAVES, gravar, ler } from '../lib/armazenamento';
import { formatarMoeda, lerValorEmReais } from '../lib/formatar';
import { gerarIdPedido, type Pedido } from '../lib/pedido';
import { CHAVE_DEMO, gerarPayloadPix } from '../lib/pix';
import { link, navegar } from '../lib/rotas';
import type { Endereco, FormaPagamento } from '../lib/tipos';

const ENDERECO_VAZIO: Endereco = { rua: '', numero: '', bairro: '', cidade: 'Caruaru', complemento: '', referencia: '' };

type Erros = Partial<Record<'rua' | 'numero' | 'bairro' | 'troco', string>>;

export function PaginaCheckout() {
  const { sacola, limpar, salvarPedido } = useApp();
  const { restaurante, totais } = useTotais();
  const [endereco, setEndereco] = useState<Endereco>(() => ({ ...ENDERECO_VAZIO, ...ler<Partial<Endereco>>(CHAVES.endereco, {}) }));
  const [pagamento, setPagamento] = useState<FormaPagamento>('pix');
  const [semTroco, setSemTroco] = useState(false);
  const [troco, setTroco] = useState('');
  const [erros, setErros] = useState<Erros>({});

  if (!sacola.linhas.length || !restaurante) {
    return (
      <>
        <h1 tabIndex={-1} className="titulo-pagina">Finalizar pedido</h1>
        <EstadoVazio emoji="🧾" titulo="Nada para finalizar" acao={<a href={link.inicio()} className="botao-primario">Escolher restaurante</a>}>
          Sua sacola está vazia. Adicione pelo menos um prato para chegar aqui.
        </EstadoVazio>
      </>
    );
  }

  function campo<K extends keyof Endereco>(chave: K, valor: Endereco[K]) {
    setEndereco((e) => ({ ...e, [chave]: valor }));
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!restaurante) return;
    const novos: Erros = {};
    if (!endereco.rua.trim()) novos.rua = 'Informe a rua.';
    if (!endereco.numero.trim()) novos.numero = 'Informe o número (ou “s/n”).';
    if (!endereco.bairro.trim()) novos.bairro = 'Informe o bairro.';
    let trocoPara: number | null = null;
    if (pagamento === 'dinheiro' && !semTroco) {
      const v = lerValorEmReais(troco);
      if (v === null) novos.troco = 'Digite um valor, por exemplo 50 ou 50,00.';
      else if (v < totais.total) novos.troco = `O troco precisa ser para um valor igual ou maior que ${formatarMoeda(totais.total)}.`;
      else trocoPara = v;
    }
    setErros(novos);
    const primeiro = Object.keys(novos)[0];
    if (primeiro) {
      document.getElementById(`campo-${primeiro}`)?.focus();
      return;
    }

    const id = gerarIdPedido();
    const pedido: Pedido = {
      id,
      criadoEm: Date.now(),
      restauranteId: restaurante.id,
      restauranteNome: restaurante.nome,
      restauranteEmoji: restaurante.emoji,
      linhas: sacola.linhas,
      totais: { subtotal: totais.subtotal, desconto: totais.desconto, taxaEntrega: totais.taxaEntrega, total: totais.total },
      cupom: totais.cupomAplicado?.codigo ?? null,
      endereco,
      pagamento,
      trocoPara,
      pixCopiaECola:
        pagamento === 'pix'
          ? gerarPayloadPix({ chave: CHAVE_DEMO, nome: 'Chego Demonstracao', cidade: restaurante.cidade, valorCentavos: totais.total, txid: id })
          : null,
    };
    gravar(CHAVES.endereco, endereco);
    salvarPedido(pedido);
    limpar();
    navegar(link.pedido(id));
  }

  const erroProps = (k: keyof Erros) =>
    erros[k] ? { 'aria-invalid': true as const, 'aria-describedby': `erro-${k}` } : {};

  return (
    <>
      <h1 tabIndex={-1} className="titulo-pagina">Finalizar pedido</h1>
      <form className="layout-duas-colunas" onSubmit={enviar} noValidate>
        <div className="pilha">
          <fieldset className="painel">
            <legend>Endereço de entrega</legend>
            <div className="grade-campos">
              <label className="campo campo-largo">
                <span>Rua *</span>
                <input id="campo-rua" value={endereco.rua} onChange={(e) => campo('rua', e.target.value)} autoComplete="address-line1" {...erroProps('rua')} />
                {erros.rua && <small id="erro-rua" className="erro">{erros.rua}</small>}
              </label>
              <label className="campo">
                <span>Número *</span>
                <input id="campo-numero" value={endereco.numero} onChange={(e) => campo('numero', e.target.value)} inputMode="numeric" {...erroProps('numero')} />
                {erros.numero && <small id="erro-numero" className="erro">{erros.numero}</small>}
              </label>
              <label className="campo">
                <span>Bairro *</span>
                <input id="campo-bairro" value={endereco.bairro} onChange={(e) => campo('bairro', e.target.value)} {...erroProps('bairro')} />
                {erros.bairro && <small id="erro-bairro" className="erro">{erros.bairro}</small>}
              </label>
              <label className="campo">
                <span>Cidade</span>
                <select value={endereco.cidade} onChange={(e) => campo('cidade', e.target.value as Endereco['cidade'])}>
                  <option>Caruaru</option>
                  <option>Recife</option>
                </select>
              </label>
              <label className="campo">
                <span>Complemento</span>
                <input value={endereco.complemento} onChange={(e) => campo('complemento', e.target.value)} placeholder="Apto, bloco…" autoComplete="address-line2" />
              </label>
              <label className="campo campo-largo">
                <span>Ponto de referência</span>
                <input value={endereco.referencia} onChange={(e) => campo('referencia', e.target.value)} placeholder="Ex.: perto da feira" />
              </label>
            </div>
            {endereco.cidade !== restaurante.cidade && (
              <p className="alerta" role="status">
                Atenção: {restaurante.nome} fica em {restaurante.cidade}. Nesta demonstração o pedido segue mesmo assim.
              </p>
            )}
          </fieldset>

          <fieldset className="painel">
            <legend>Forma de pagamento</legend>
            <div className="pagamentos">
              {([
                ['pix', 'Pix', '⚡'],
                ['cartao', 'Cartão na entrega', '💳'],
                ['dinheiro', 'Dinheiro', '💵'],
              ] as const).map(([valor, rotulo, emoji]) => (
                <label key={valor} className="opcao-pagamento">
                  <input type="radio" name="pagamento" value={valor} checked={pagamento === valor} onChange={() => setPagamento(valor)} />
                  <span aria-hidden="true">{emoji}</span> {rotulo}
                </label>
              ))}
            </div>

            {pagamento === 'pix' && (
              <p className="texto-suave">
                Ao confirmar, geramos um código <strong>Pix copia e cola</strong> de demonstração. Ele tem o formato oficial, mas a chave é fictícia: nada é cobrado.
              </p>
            )}

            {pagamento === 'cartao' && (
              <div className="cartao-visual" aria-label="Pré-visualização de cartão (demonstração)">
                <div className="cartao">
                  <span className="cartao-chip" aria-hidden="true" />
                  <span className="cartao-numero">•••• •••• •••• 4242</span>
                  <span className="cartao-nome">NOME NO CARTÃO</span>
                </div>
                <p className="texto-suave">
                  Só visual: o entregador leva a maquininha. <strong>Não digite dados de cartão reais</strong> em sites de demonstração.
                </p>
              </div>
            )}

            {pagamento === 'dinheiro' && (
              <div className="pilha-pequena">
                <label className="opcao">
                  <input type="checkbox" checked={semTroco} onChange={(e) => setSemTroco(e.target.checked)} />
                  <span>Não preciso de troco</span>
                </label>
                {!semTroco && (
                  <label className="campo">
                    <span>Troco para quanto?</span>
                    <input
                      id="campo-troco"
                      value={troco}
                      onChange={(e) => setTroco(e.target.value)}
                      inputMode="decimal"
                      placeholder={`Ex.: ${Math.ceil(totais.total / 100 / 10) * 10},00`}
                      {...erroProps('troco')}
                    />
                    {erros.troco && <small id="erro-troco" className="erro">{erros.troco}</small>}
                    {!erros.troco && lerValorEmReais(troco) !== null && (lerValorEmReais(troco) as number) >= totais.total && (
                      <small className="texto-suave">Troco: {formatarMoeda((lerValorEmReais(troco) as number) - totais.total)}</small>
                    )}
                  </label>
                )}
              </div>
            )}
          </fieldset>
        </div>

        <aside className="painel resumo">
          <h2>
            <span aria-hidden="true">{restaurante.emoji}</span> {restaurante.nome}
          </h2>
          <ul className="resumo-itens">
            {sacola.linhas.map((l) => (
              <li key={l.chave}>
                <span>{l.quantidade}× {l.nome}</span>
              </li>
            ))}
          </ul>
          <LinhasTotais />
          <button type="submit" className="botao-primario largura-total">Fazer pedido · {formatarMoeda(totais.total)}</button>
          <p className="texto-suave pequeno">Projeto de portfólio: o pedido é simulado e nenhum restaurante recebe nada.</p>
          <a href={link.sacola()} className="botao-texto">Voltar para a sacola</a>
        </aside>
      </form>
    </>
  );
}
