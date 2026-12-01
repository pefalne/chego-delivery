import type { Restaurante } from '../lib/tipos';

/** Restaurantes FICTÍCIOS. Nomes, notas e preços são apenas exemplos. */

export const CATEGORIAS = [
  { id: 'todos', nome: 'Todos', emoji: '🍽️' },
  { id: 'nordestina', nome: 'Nordestina', emoji: '🌵' },
  { id: 'lanches', nome: 'Lanches', emoji: '🍔' },
  { id: 'pizza', nome: 'Pizza', emoji: '🍕' },
  { id: 'japonesa', nome: 'Japonesa', emoji: '🍣' },
  { id: 'doces', nome: 'Açaí e doces', emoji: '🍨' },
  { id: 'marmita', nome: 'Marmita', emoji: '🍱' },
] as const;

export const RESTAURANTES: Restaurante[] = [
  {
    id: 'cuscuzeria-pe-de-serra',
    nome: 'Cuscuzeria Pé de Serra',
    categoria: 'nordestina',
    cidade: 'Caruaru',
    bairro: 'Maurício de Nassau',
    emoji: '🌽',
    cor: '#F5C242',
    nota: 4.8,
    avaliacoes: 1243,
    tempoMin: 25,
    tempoMax: 40,
    taxaEntrega: 499,
    pedidoMinimo: 1500,
    descricao: 'Cuscuz recheado, tapioca e café coado na hora.',
    secoes: [
      {
        titulo: 'Cuscuz recheado',
        itens: [
          {
            id: 'cuscuz-charque', nome: 'Cuscuz com charque', emoji: '🌽', preco: 2290, destaque: true,
            descricao: 'Cuscuz de milho com charque acebolada e manteiga de garrafa.',
            opcionais: [
              { id: 'queijo-coalho', nome: 'Queijo coalho', preco: 400 },
              { id: 'ovo', nome: 'Ovo frito', preco: 250 },
              { id: 'nata', nome: 'Nata', preco: 300 },
            ],
          },
          {
            id: 'cuscuz-galinha', nome: 'Cuscuz com galinha guisada', emoji: '🍗', preco: 2190,
            descricao: 'Galinha guisada com coentro e pimenta-de-cheiro.',
            opcionais: [{ id: 'queijo-coalho', nome: 'Queijo coalho', preco: 400 }],
          },
          { id: 'cuscuz-ovo', nome: 'Cuscuz com ovo e queijo', emoji: '🍳', preco: 1490, descricao: 'O clássico do café da manhã nordestino.' },
        ],
      },
      {
        titulo: 'Tapiocas',
        itens: [
          {
            id: 'tapioca-coco', nome: 'Tapioca de coco com leite condensado', emoji: '🥥', preco: 1190,
            descricao: 'Massa fininha, coco ralado na hora.',
          },
          {
            id: 'tapioca-carne-sol', nome: 'Tapioca de carne de sol', emoji: '🫓', preco: 1790,
            descricao: 'Carne de sol desfiada com queijo coalho.',
            opcionais: [{ id: 'cebola', nome: 'Cebola caramelizada', preco: 200 }],
          },
        ],
      },
      {
        titulo: 'Bebidas',
        itens: [{ id: 'cafe', nome: 'Café coado (300 ml)', emoji: '☕', preco: 590, descricao: 'Café de Taquaritinga do Norte.' }],
      },
    ],
  },
  {
    id: 'brasa-do-moura',
    nome: 'Brasa do Moura',
    categoria: 'nordestina',
    cidade: 'Caruaru',
    bairro: 'Alto do Moura',
    emoji: '🍖',
    cor: '#E2733A',
    nota: 4.7,
    avaliacoes: 892,
    tempoMin: 40,
    tempoMax: 55,
    taxaEntrega: 699,
    pedidoMinimo: 3000,
    descricao: 'Bode assado, macaxeira e baião de dois.',
    secoes: [
      {
        titulo: 'Pratos',
        itens: [
          {
            id: 'bode-assado', nome: 'Bode assado (serve 2)', emoji: '🍖', preco: 6990, destaque: true,
            descricao: 'Acompanha baião de dois, macaxeira, farofa e vinagrete.',
            opcionais: [
              { id: 'pirao', nome: 'Pirão de leite', preco: 800 },
              { id: 'feijao-verde', nome: 'Feijão verde', preco: 900 },
            ],
          },
          {
            id: 'carne-sol', nome: 'Carne de sol na nata', emoji: '🥩', preco: 5490,
            descricao: 'Carne de sol gratinada na nata com macaxeira cozida.',
          },
          {
            id: 'galinha-capoeira', nome: 'Galinha de capoeira', emoji: '🍲', preco: 5990,
            descricao: 'Guisada lentamente, com arroz e pirão.',
          },
        ],
      },
      {
        titulo: 'Acompanhamentos',
        itens: [
          { id: 'macaxeira-frita', nome: 'Macaxeira frita', emoji: '🍟', preco: 1590, descricao: 'Porção crocante com manteiga de garrafa.' },
          { id: 'baiao', nome: 'Baião de dois', emoji: '🍚', preco: 1890, descricao: 'Feijão-de-corda, arroz, queijo coalho e nata.' },
        ],
      },
      {
        titulo: 'Bebidas',
        itens: [
          {
            id: 'suco-caja', nome: 'Suco de cajá (500 ml)', emoji: '🧃', preco: 890, descricao: 'Feito com polpa da fruta.',
            opcionais: [{ id: 'sem-acucar', nome: 'Sem açúcar', preco: 0 }],
          },
        ],
      },
    ],
  },
  {
    id: 'forno-de-barro',
    nome: 'Pizzaria Forno de Barro',
    categoria: 'pizza',
    cidade: 'Caruaru',
    bairro: 'Universitário',
    emoji: '🍕',
    cor: '#C95B3C',
    nota: 4.6,
    avaliacoes: 2018,
    tempoMin: 35,
    tempoMax: 50,
    taxaEntrega: 0,
    pedidoMinimo: 3500,
    descricao: 'Pizza de fermentação lenta em forno a lenha.',
    secoes: [
      {
        titulo: 'Pizzas grandes (8 fatias)',
        itens: [
          {
            id: 'pizza-charque', nome: 'Charque com cebola roxa', emoji: '🍕', preco: 5490, destaque: true,
            descricao: 'Molho de tomate, muçarela, charque desfiada e cebola roxa.',
            opcionais: [
              { id: 'borda-catupiry', nome: 'Borda recheada de requeijão', preco: 900 },
              { id: 'extra-queijo', nome: 'Queijo extra', preco: 700 },
            ],
          },
          {
            id: 'pizza-margherita', nome: 'Margherita', emoji: '🍅', preco: 4590,
            descricao: 'Tomate, muçarela de búfala e manjericão.',
            opcionais: [{ id: 'borda-catupiry', nome: 'Borda recheada de requeijão', preco: 900 }],
          },
          {
            id: 'pizza-calabresa', nome: 'Calabresa', emoji: '🧅', preco: 4290,
            descricao: 'Calabresa fatiada, cebola e azeitona.',
            opcionais: [{ id: 'borda-catupiry', nome: 'Borda recheada de requeijão', preco: 900 }],
          },
        ],
      },
      {
        titulo: 'Pizzas doces',
        itens: [
          { id: 'pizza-cartola', nome: 'Cartola', emoji: '🍌', preco: 3990, descricao: 'Banana, queijo coalho, açúcar e canela.' },
        ],
      },
      {
        titulo: 'Bebidas',
        itens: [
          { id: 'refri-2l', nome: 'Refrigerante 2 L', emoji: '🥤', preco: 1290, descricao: 'Sabores variados, conforme estoque.' },
          { id: 'agua', nome: 'Água mineral 500 ml', emoji: '💧', preco: 400, descricao: 'Com ou sem gás.' },
        ],
      },
    ],
  },
  {
    id: 'hamburgueria-da-feira',
    nome: 'Hamburgueria da Feira',
    categoria: 'lanches',
    cidade: 'Caruaru',
    bairro: 'Centro',
    emoji: '🍔',
    cor: '#3E5BD9',
    nota: 4.5,
    avaliacoes: 1577,
    tempoMin: 20,
    tempoMax: 35,
    taxaEntrega: 599,
    pedidoMinimo: 2000,
    descricao: 'Hambúrguer artesanal com ingredientes da região.',
    secoes: [
      {
        titulo: 'Hambúrgueres',
        itens: [
          {
            id: 'burger-coalho', nome: 'Burger Coalho', emoji: '🍔', preco: 2990, destaque: true,
            descricao: 'Blend 160 g, queijo coalho grelhado e melaço de cana.',
            opcionais: [
              { id: 'bacon', nome: 'Bacon', preco: 550 },
              { id: 'blend-extra', nome: 'Blend extra 160 g', preco: 1100 },
              { id: 'ovo', nome: 'Ovo', preco: 300 },
            ],
          },
          {
            id: 'burger-classico', nome: 'Clássico', emoji: '🧀', preco: 2490,
            descricao: 'Blend 160 g, cheddar, alface, tomate e molho da casa.',
            opcionais: [
              { id: 'bacon', nome: 'Bacon', preco: 550 },
              { id: 'cheddar-extra', nome: 'Cheddar extra', preco: 400 },
            ],
          },
          {
            id: 'burger-veg', nome: 'Veg de feijão-verde', emoji: '🌱', preco: 2690,
            descricao: 'Hambúrguer de feijão-verde, rúcula e maionese de ervas.',
          },
        ],
      },
      {
        titulo: 'Porções',
        itens: [
          {
            id: 'fritas', nome: 'Batata frita', emoji: '🍟', preco: 1490, descricao: 'Porção média com sal e alecrim.',
            opcionais: [{ id: 'cheddar-bacon', nome: 'Cheddar e bacon', preco: 800 }],
          },
        ],
      },
      {
        titulo: 'Bebidas',
        itens: [
          { id: 'milkshake', nome: 'Milkshake de doce de leite', emoji: '🥛', preco: 1690, descricao: '400 ml.' },
          { id: 'refri-lata', nome: 'Refrigerante lata', emoji: '🥤', preco: 650, descricao: '350 ml.' },
        ],
      },
    ],
  },
  {
    id: 'marmitaria-vo-zefinha',
    nome: 'Marmitaria Vó Zefinha',
    categoria: 'marmita',
    cidade: 'Caruaru',
    bairro: 'Indianópolis',
    emoji: '🍱',
    cor: '#2F8F6A',
    nota: 4.9,
    avaliacoes: 3104,
    tempoMin: 20,
    tempoMax: 30,
    taxaEntrega: 299,
    pedidoMinimo: 1500,
    descricao: 'Comida caseira com tempero de vó, todo dia.',
    secoes: [
      {
        titulo: 'Marmitas do dia',
        itens: [
          {
            id: 'marmita-frango', nome: 'Frango assado', emoji: '🍗', preco: 1890, destaque: true,
            descricao: 'Arroz, feijão, macarrão, salada e frango assado.',
            opcionais: [
              { id: 'farofa', nome: 'Farofa', preco: 150 },
              { id: 'ovo', nome: 'Ovo cozido', preco: 200 },
            ],
          },
          {
            id: 'marmita-figado', nome: 'Fígado acebolado', emoji: '🥘', preco: 1790,
            descricao: 'Arroz, feijão, purê e fígado acebolado.',
          },
          {
            id: 'marmita-peixe', nome: 'Peixe ao molho', emoji: '🐟', preco: 2190,
            descricao: 'Arroz, pirão e filé de peixe ao molho de coco.',
          },
          {
            id: 'marmita-fit', nome: 'Fit de frango grelhado', emoji: '🥗', preco: 2090,
            descricao: 'Arroz integral, legumes e frango grelhado.',
          },
        ],
      },
      {
        titulo: 'Sobremesas',
        itens: [
          { id: 'doce-leite', nome: 'Doce de leite caseiro', emoji: '🍮', preco: 690, descricao: 'Pote de 150 g.' },
          { id: 'cocada', nome: 'Cocada de forno', emoji: '🥥', preco: 590, descricao: 'Unidade.' },
        ],
      },
    ],
  },
  {
    id: 'tapiocaria-boa-viagem',
    nome: 'Tapiocaria Beira-Mar',
    categoria: 'nordestina',
    cidade: 'Recife',
    bairro: 'Boa Viagem',
    emoji: '🥞',
    cor: '#5FB3C9',
    nota: 4.6,
    avaliacoes: 768,
    tempoMin: 25,
    tempoMax: 40,
    taxaEntrega: 799,
    pedidoMinimo: 1800,
    descricao: 'Tapiocas, bolo de rolo e sucos regionais.',
    secoes: [
      {
        titulo: 'Tapiocas salgadas',
        itens: [
          {
            id: 'tapioca-frango-catupiry', nome: 'Frango com requeijão', emoji: '🥞', preco: 1690, destaque: true,
            descricao: 'Frango desfiado temperado e requeijão cremoso.',
            opcionais: [{ id: 'milho', nome: 'Milho', preco: 150 }],
          },
          {
            id: 'tapioca-queijo', nome: 'Queijo coalho com orégano', emoji: '🧀', preco: 1290,
            descricao: 'Simples e bem feita.',
          },
        ],
      },
      {
        titulo: 'Doces',
        itens: [
          {
            id: 'bolo-rolo', nome: 'Bolo de rolo (fatia)', emoji: '🍰', preco: 990,
            descricao: 'Recheio de goiabada, camadas finas.',
          },
          {
            id: 'tapioca-romeu', nome: 'Romeu e Julieta', emoji: '🍯', preco: 1390,
            descricao: 'Queijo coalho e goiabada derretida.',
          },
        ],
      },
      {
        titulo: 'Bebidas',
        itens: [
          {
            id: 'suco-graviola', nome: 'Suco de graviola (500 ml)', emoji: '🧃', preco: 990, descricao: 'Com leite ou com água.',
            opcionais: [{ id: 'com-leite', nome: 'Com leite', preco: 150 }],
          },
          { id: 'agua-coco', nome: 'Água de coco (500 ml)', emoji: '🥥', preco: 790, descricao: 'Gelada.' },
        ],
      },
    ],
  },
  {
    id: 'sushi-capibaribe',
    nome: 'Sushi Capibaribe',
    categoria: 'japonesa',
    cidade: 'Recife',
    bairro: 'Graças',
    emoji: '🍣',
    cor: '#E36B8A',
    nota: 4.4,
    avaliacoes: 1120,
    tempoMin: 40,
    tempoMax: 60,
    taxaEntrega: 899,
    pedidoMinimo: 4000,
    descricao: 'Combinados e temakis com peixe fresco.',
    secoes: [
      {
        titulo: 'Combinados',
        itens: [
          {
            id: 'combo-20', nome: 'Combinado 20 peças', emoji: '🍣', preco: 6990, destaque: true,
            descricao: 'Sashimi, niguiri, uramaki e hossomaki de salmão.',
            opcionais: [
              { id: 'shoyu-light', nome: 'Shoyu light', preco: 0 },
              { id: 'gengibre-extra', nome: 'Gengibre extra', preco: 200 },
            ],
          },
          { id: 'combo-hot', nome: 'Hot Philadelphia 10 peças', emoji: '🍤', preco: 3290, descricao: 'Empanado, com cream cheese e tarê.' },
        ],
      },
      {
        titulo: 'Temakis',
        itens: [
          {
            id: 'temaki-salmao', nome: 'Temaki de salmão', emoji: '🌯', preco: 2990,
            descricao: 'Salmão em cubos, cebolinha e gergelim.',
            opcionais: [{ id: 'cream-cheese', nome: 'Cream cheese', preco: 400 }],
          },
          { id: 'temaki-camarao', nome: 'Temaki de camarão', emoji: '🦐', preco: 3290, descricao: 'Camarão empanado e maionese de sriracha.' },
        ],
      },
      {
        titulo: 'Entradas',
        itens: [
          { id: 'guioza', nome: 'Guioza (6 unidades)', emoji: '🥟', preco: 2490, descricao: 'Recheio de porco e legumes.' },
          { id: 'missoshiru', nome: 'Missoshiru', emoji: '🍜', preco: 1290, descricao: 'Sopa de missô com tofu.' },
        ],
      },
    ],
  },
  {
    id: 'acai-maracatu',
    nome: 'Açaí Maracatu',
    categoria: 'doces',
    cidade: 'Recife',
    bairro: 'Casa Forte',
    emoji: '🍨',
    cor: '#7A4FC9',
    nota: 4.7,
    avaliacoes: 2456,
    tempoMin: 15,
    tempoMax: 30,
    taxaEntrega: 399,
    pedidoMinimo: 1200,
    descricao: 'Açaí batido na hora e sorvetes de frutas regionais.',
    secoes: [
      {
        titulo: 'Açaí',
        itens: [
          {
            id: 'acai-500', nome: 'Açaí 500 ml', emoji: '🍇', preco: 1990, destaque: true,
            descricao: 'Açaí puro batido com guaraná. Monte do seu jeito.',
            opcionais: [
              { id: 'leite-ninho', nome: 'Leite em pó', preco: 250 },
              { id: 'granola', nome: 'Granola', preco: 200 },
              { id: 'banana', nome: 'Banana', preco: 200 },
              { id: 'pacoca', nome: 'Paçoca', preco: 250 },
              { id: 'creme-cupuacu', nome: 'Creme de cupuaçu', preco: 400 },
            ],
          },
          {
            id: 'acai-300', nome: 'Açaí 300 ml', emoji: '🍇', preco: 1390,
            descricao: 'Para matar a vontade.',
            opcionais: [
              { id: 'leite-ninho', nome: 'Leite em pó', preco: 250 },
              { id: 'granola', nome: 'Granola', preco: 200 },
            ],
          },
        ],
      },
      {
        titulo: 'Sorvetes',
        itens: [
          { id: 'sorvete-tapioca', nome: 'Sorvete de tapioca (2 bolas)', emoji: '🍦', preco: 1290, descricao: 'Sabor de infância.' },
          { id: 'sorvete-mangaba', nome: 'Sorvete de mangaba (2 bolas)', emoji: '🍨', preco: 1290, descricao: 'Fruta do Nordeste.' },
        ],
      },
      {
        titulo: 'Para acompanhar',
        itens: [
          { id: 'brownie', nome: 'Brownie', emoji: '🍫', preco: 890, descricao: 'Com castanha-de-caju.' },
          { id: 'cafe-gelado', nome: 'Café gelado', emoji: '🧋', preco: 1190, descricao: '400 ml com doce de leite.' },
        ],
      },
    ],
  },
];

export function buscarRestaurante(id: string): Restaurante | undefined {
  return RESTAURANTES.find((r) => r.id === id);
}

function semAcento(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Busca por nome do restaurante, bairro, cidade ou nome de prato. */
export function filtrarRestaurantes(lista: Restaurante[], termo: string, categoria: string): Restaurante[] {
  const t = semAcento(termo.trim());
  return lista.filter((r) => {
    if (categoria !== 'todos' && r.categoria !== categoria) return false;
    if (!t) return true;
    const alvo = [r.nome, r.bairro, r.cidade, r.descricao, ...r.secoes.flatMap((s) => s.itens.map((i) => i.nome))]
      .map(semAcento)
      .join(' ');
    return alvo.includes(t);
  });
}
