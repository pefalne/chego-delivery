import { useApp } from '../estado';
import { contarItens } from '../lib/sacola';
import { link } from '../lib/rotas';
import { IconeRecibo, IconeSacola } from './Icones';
import { Logo } from './Logo';

export function Cabecalho() {
  const { sacola } = useApp();
  const qtd = contarItens(sacola.linhas);
  return (
    <header className="cabecalho">
      <div className="cabecalho-interno">
        <a href={link.inicio()} className="marca" aria-label="Chegô, página inicial">
          <Logo />
          <span className="marca-nome">Chegô</span>
        </a>
        <nav aria-label="Principal" className="cabecalho-acoes">
          <a href={link.pedidos()} className="botao-cabecalho" aria-label="Meus pedidos">
            <IconeRecibo />
            <span className="so-desktop" aria-hidden="true">Meus pedidos</span>
          </a>
          <a href={link.sacola()} className="botao-cabecalho botao-sacola" aria-label={`Sacola, ${qtd} ${qtd === 1 ? 'item' : 'itens'}`}>
            <IconeSacola />
            <span className="so-desktop" aria-hidden="true">Sacola</span>
            {qtd > 0 && <span className="selo" aria-hidden="true">{qtd}</span>}
          </a>
        </nav>
      </div>
    </header>
  );
}
