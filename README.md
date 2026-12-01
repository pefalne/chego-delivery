# Chegô · app de delivery de demonstração

[![CI](https://img.shields.io/github/actions/workflow/status/pefalne/chego-delivery/ci.yml?branch=main&label=CI)](https://github.com/pefalne/chego-delivery/actions/workflows/ci.yml) [![CodeQL](https://img.shields.io/github/actions/workflow/status/pefalne/chego-delivery/codeql.yml?branch=main&label=CodeQL)](https://github.com/pefalne/chego-delivery/actions/workflows/codeql.yml)

> **Projeto de portfólio. Os pedidos não são reais:** restaurantes, preços e notas são fictícios, nada é cobrado e nada é entregue.

O Chegô é um app web de delivery de comida com restaurantes inventados de Caruaru e Recife. O fluxo completo roda no navegador, sem backend: buscar, abrir o cardápio, montar a sacola com opcionais, aplicar cupom, finalizar com Pix, cartão ou dinheiro e acompanhar o pedido.

| Início | Sacola |
|---|---|
| ![Tela inicial com busca, categorias e restaurantes](docs/inicio.png) | ![Cardápio do restaurante no celular](docs/restaurante.png) |

## O que dá pra fazer

- **Início:** busca por restaurante, prato ou bairro (sem diferenciar acentos), filtro por categoria e cidade, cards com nota, tempo e taxa de entrega.
- **Restaurante:** cardápio dividido em seções, item com opcionais e observação, aviso quando a sacola tem itens de outro restaurante.
- **Sacola:** muda a quantidade, remove itens, cupons de exemplo, aviso de pedido mínimo, subtotal, desconto, taxa e total.
- **Checkout:** endereço com validação, pagamento por **Pix** (gera um "Pix copia e cola" de demonstração no padrão BR Code, com CRC16), **cartão** (só visual) ou **dinheiro** (calcula o troco).
- **Acompanhamento:** linha do tempo simulada, *confirmado → preparando → saiu para entrega → entregue*, acelerada para cerca de 75 segundos.
- **Meus pedidos:** histórico salvo no `localStorage` deste navegador.

Cupons para testar: `CHEGO10`, `CARUARU5` e `FRETEGRATIS`.

## Como rodar

Precisa de Node 18 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm test         # testes da lógica (vitest)
npm run build    # gera a pasta dist/ para hospedagem estática
```

## Decisões técnicas

- **Vite + React + TypeScript**, sem biblioteca de UI. O bundle fica em cerca de 61 kB gzip.
- **Rotas com hash** (`#/restaurante/...`). Funcionam em qualquer hospedagem estática (Vercel, GitHub Pages) sem precisar de regra de reescrita.
- **Dinheiro em centavos inteiros**, para não ter erro de ponto flutuante (0,1 + 0,2).
- **Lógica pura separada da interface** (`src/lib`): cálculo da sacola, cupons, Pix e status do pedido são funções testáveis, sem React.
- **Pix BR Code:** monta os campos EMV (TLV) e calcula o CRC16-CCITT (polinômio 0x1021, valor inicial 0xFFFF). O teste confere o resultado com o exemplo do manual do Banco Central. A chave é fictícia (`demonstracao@chego.example`).
- **Status do pedido derivado do tempo:** o status não é guardado, é calculado a partir da hora em que o pedido foi criado. Recarregar a página não quebra a simulação.
- **localStorage com try/catch:** em modo privado, com cota cheia ou JSON corrompido, o app continua funcionando.
- **Estado global com `useReducer` + Context:** pequeno e testável, sem Redux.
- **Imagens:** só emoji e SVG desenhados no próprio código. Nenhuma imagem de terceiros.

## Acessibilidade e responsividade

- Feito primeiro para o celular. Testado em 375 px sem rolagem horizontal; no computador, cardápio e sacola ficam lado a lado, assim como checkout e resumo.
- Foco visível em todos os controles, link "Pular para o conteúdo" e foco no título a cada troca de tela.
- Modal do item com `<dialog>` nativo: prende o foco e fecha com Esc.
- Botões de ícone com `aria-label`, status do pedido e mensagens de cupom em `aria-live`, erros de formulário ligados ao campo.
- `prefers-reduced-motion` respeitado: animações e rolagem suave desligam.
- Estados vazios explicam o que fazer ("Sua sacola está vazia…").

## Estrutura

```
src/
  data/restaurantes.ts   restaurantes e cardápios fictícios
  lib/                   lógica pura + testes (sacola, pix, pedido, rotas, armazenamento)
  components/            cabeçalho, card, modal do item, sacola, contador
  pages/                 início, restaurante, sacola, checkout, pedido, meus pedidos
  estado.tsx             sacola e pedidos (reducer + localStorage)
  estilos.css            tokens de marca e layout
```

## Licença

MIT. Veja [LICENSE](LICENSE).
