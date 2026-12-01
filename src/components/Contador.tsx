import { IconeLixo, IconeMais, IconeMenos } from './Icones';

interface Props {
  valor: number;
  aoMudar: (n: number) => void;
  rotulo: string;
  minimo?: number;
  lixeiraNoUm?: boolean;
}

export function Contador({ valor, aoMudar, rotulo, minimo = 1, lixeiraNoUm = false }: Props) {
  const removendo = lixeiraNoUm && valor === 1;
  return (
    <div className="contador" role="group" aria-label={`Quantidade de ${rotulo}`}>
      <button
        type="button"
        className="botao-icone"
        onClick={() => aoMudar(valor - 1)}
        disabled={!lixeiraNoUm && valor <= minimo}
        aria-label={removendo ? `Remover ${rotulo}` : `Diminuir quantidade de ${rotulo}`}
      >
        {removendo ? <IconeLixo /> : <IconeMenos />}
      </button>
      <output aria-live="polite" aria-label={`${valor} ${valor === 1 ? 'unidade' : 'unidades'}`}>{valor}</output>
      <button type="button" className="botao-icone" onClick={() => aoMudar(valor + 1)} disabled={valor >= 99} aria-label={`Aumentar quantidade de ${rotulo}`}>
        <IconeMais />
      </button>
    </div>
  );
}
