import { useEffect, useId, useRef, useState } from 'react';
import { formatarMoeda } from '../lib/formatar';
import type { ItemCardapio, Opcional } from '../lib/tipos';
import { Contador } from './Contador';
import { IconeFechar } from './Icones';

interface Props {
  item: ItemCardapio | null;
  avisoTroca: string | null;
  aoFechar: () => void;
  aoAdicionar: (dados: { opcionais: Opcional[]; observacao: string; quantidade: number }) => void;
}

export function ModalItem({ item, avisoTroca, aoFechar, aoAdicionar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();
  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [observacao, setObservacao] = useState('');
  const [quantidade, setQuantidade] = useState(1);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item) {
      setSelecionados([]);
      setObservacao('');
      setQuantidade(1);
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [item]);

  if (!item) return <dialog ref={ref} className="modal" onClose={aoFechar} />;

  const opcionais = (item.opcionais ?? []).filter((o) => selecionados.includes(o.id));
  const unitario = item.preco + opcionais.reduce((s, o) => s + o.preco, 0);

  function alternar(id: string) {
    setSelecionados((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));
  }

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={idTitulo}
      onClose={aoFechar}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <form
        method="dialog"
        className="modal-conteudo"
        onSubmit={(e) => {
          e.preventDefault();
          aoAdicionar({ opcionais, observacao: observacao.trim(), quantidade });
          ref.current?.close();
        }}
      >
        <div className="modal-topo">
          <span className="modal-emoji" aria-hidden="true">{item.emoji}</span>
          <button type="button" className="botao-icone modal-fechar" onClick={() => ref.current?.close()} aria-label="Fechar">
            <IconeFechar />
          </button>
        </div>
        <h2 id={idTitulo}>{item.nome}</h2>
        <p className="texto-suave">{item.descricao}</p>
        <p className="preco-destaque">{formatarMoeda(item.preco)}</p>

        {item.opcionais && item.opcionais.length > 0 && (
          <fieldset className="opcionais">
            <legend>Quer turbinar? <span className="texto-suave">(opcional)</span></legend>
            {item.opcionais.map((o) => (
              <label key={o.id} className="opcao">
                <input type="checkbox" checked={selecionados.includes(o.id)} onChange={() => alternar(o.id)} />
                <span>{o.nome}</span>
                <span className="opcao-preco">{o.preco ? `+ ${formatarMoeda(o.preco)}` : 'sem custo'}</span>
              </label>
            ))}
          </fieldset>
        )}

        <label className="campo">
          <span>Alguma observação?</span>
          <textarea
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            maxLength={140}
            rows={2}
            placeholder="Ex.: sem cebola, ponto da carne, troco…"
          />
          <small className="texto-suave">{observacao.length}/140</small>
        </label>

        {avisoTroca && <p className="alerta" role="note">{avisoTroca}</p>}

        <div className="modal-rodape">
          <Contador valor={quantidade} aoMudar={setQuantidade} rotulo={item.nome} />
          <button type="submit" className="botao-primario">
            Adicionar <span>{formatarMoeda(unitario * quantidade)}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
}
