import { useEffect, useRef } from 'react';
import { Cabecalho } from './components/Cabecalho';
import { EstadoVazio } from './components/EstadoVazio';
import { useApp } from './estado';
import { lerRota, link, useHash } from './lib/rotas';
import { PaginaCheckout } from './pages/Checkout';
import { Inicio } from './pages/Inicio';
import { MeusPedidos } from './pages/MeusPedidos';
import { PaginaPedido } from './pages/Pedido';
import { PaginaRestaurante } from './pages/Restaurante';
import { PaginaSacola } from './pages/Sacola';

export function App() {
  const hash = useHash();
  const rota = lerRota(hash);
  const { aviso } = useApp();

  const primeiraVez = useRef(true);

  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false;
      return;
    }
    window.scrollTo(0, 0);
    // Leva o foco ao título da nova tela (leitores de tela anunciam a troca de página).
    const h1 = document.querySelector<HTMLElement>('main h1');
    if (h1) h1.focus({ preventScroll: true });
  }, [hash]);

  let pagina;
  switch (rota.nome) {
    case 'inicio': pagina = <Inicio />; break;
    case 'restaurante': pagina = <PaginaRestaurante key={rota.id} id={rota.id} />; break;
    case 'sacola': pagina = <PaginaSacola />; break;
    case 'checkout': pagina = <PaginaCheckout />; break;
    case 'pedido': pagina = <PaginaPedido key={rota.id} id={rota.id} />; break;
    case 'pedidos': pagina = <MeusPedidos />; break;
    default:
      pagina = (
        <EstadoVazio emoji="🧭" titulo="Página não encontrada" acao={<a href={link.inicio()} className="botao-primario">Ir para o início</a>}>
          O endereço digitado não existe por aqui.
        </EstadoVazio>
      );
  }

  return (
    <>
      <a href="#conteudo" className="pular" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1} className="conteudo">{pagina}</main>
      <footer className="rodape">
        <p>
          <strong>Chegô</strong> é um projeto de portfólio. Restaurantes e pedidos são fictícios; nada é cobrado ou entregue.
        </p>
        <p>Feito em Caruaru-PE por Pedro Alves.</p>
      </footer>
      <div className="aviso" role="status" aria-live="polite">
        {aviso && <span className="aviso-caixa">{aviso}</span>}
      </div>
    </>
  );
}
