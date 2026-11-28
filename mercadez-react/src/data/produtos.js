/**
 * Dados dos 3 produtos (antes duplicados em arroz-camil.html, feijao-kicaldo.html,
 * macarrao-renata.html). Uma página única <ProdutoPage/> renderiza qualquer um deles.
 * Quando o backend tiver o endpoint de produtos, basta trocar este módulo por fetch.
 */
export const MERCADOS = {
  'super-mais': { nome: 'Supermercado Super Mais', curto: 'Super Mais', distancia: '1,2 km' },
  'bom-preco': { nome: 'Mercado Bom Preço', curto: 'Bom Preço', distancia: '2,4 km' },
  central: { nome: 'Mercado Central', curto: 'Mercado Central', distancia: '3,1 km' },
  atacadao: { nome: 'Atacadão Família', curto: 'Atacadão', distancia: '5,8 km' },
  hipermais: { nome: 'HiperMais Atacado', curto: 'HiperMais', distancia: '7,2 km' },
};

export const MESES = ['Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Hoje'];

export const PRODUTOS = [
  {
    slug: 'feijao-kicaldo',
    imagem: '/images/icons/feijao.jpg',
    nome: 'Feijão Kicaldo',
    nomeCurto: 'Feijão Kicaldo 1kg',
    titulo: ['Feijão Carioca Kicaldo', 'Tipo 1 — 1kg'],
    categoria: 'Feijão & Leguminosas',
    breadcrumb: ['Alimentos', 'Feijão'],
    fabricante: 'Kicaldo Alimentos Ltda.',
    promocao: true,
    metaDescription: 'Compare o preço do Feijão Kicaldo 1kg nos supermercados da região. Encontre o menor preço e economize!',
    ofertas: [
      { mercado: 'super-mais', preco: 4.99, atualizado: 'Hoje, 09:15' },
      { mercado: 'bom-preco', preco: 5.29, atualizado: 'Ontem, 18:00' },
      { mercado: 'central', preco: 5.5, atualizado: 'Ontem, 10:40' },
      { mercado: 'atacadao', preco: 5.69, atualizado: '2 dias atrás' },
      { mercado: 'hipermais', preco: 5.9, atualizado: '3 dias atrás' },
    ],
    historico: {
      min: 3.5,
      max: 8,
      media: [7.2, 6.8, 6.5, 6.2, 5.9, 5.6, 5.46],
      minimo: [6.2, 5.9, 5.7, 5.5, 5.3, 5.1, 4.99],
    },
    ficha: [
      ['Marca', 'Kicaldo Alimentos'],
      ['Peso líquido', '1 kg'],
      ['Tipo', 'Feijão Carioca Tipo 1'],
      ['Código de barras', '7898902310015'],
      ['Fabricante', 'Kicaldo Alimentos Ltda.'],
      ['Origem', 'Brasil – Paraná'],
      ['Categoria', 'Leguminosas e Grãos'],
      ['Validade', '18 meses'],
    ],
    descricao: [
      'O Feijão Carioca Kicaldo Tipo 1 é selecionado rigorosamente para garantir grãos de qualidade superior, com baixo teor de impurezas e alta uniformidade no tamanho. É o feijão que vai ao fogo rápido e oferece um caldo encorpado e saboroso.',
      'Cultivado nas melhores regiões produtoras do Brasil, o Kicaldo mantém um padrão nutricional elevado, sendo rico em proteínas, fibras e ferro — componentes essenciais para uma alimentação equilibrada.',
      'Ideal para o tradicional feijão com arroz brasileiro, sopas, feijoadas e receitas diversas. A embalagem de 1kg é prática para famílias de qualquer tamanho.',
    ],
    avaliacao: { nota: 4.7, distribuicao: [132, 33, 11, 5, 2] }, // 5★ → 1★
    avaliacoes: [
      { nome: 'Ana P.', nota: 5, data: '18 mai. 2025', texto: 'Feijão de excelente qualidade! Coze rápido e fica com um caldinho muito gostoso. Preço ótimo, encontrei no Super Mais graças ao Mercadez.' },
      { nome: 'Carlos F.', nota: 5, data: '05 mai. 2025', texto: 'Sempre compro o Kicaldo. A diferença de qualidade dos grãos é perceptível. Com o Mercadez fico sabendo quando cai de preço perto de casa.' },
      { nome: 'Luana B.', nota: 4, data: '22 abr. 2025', texto: 'Bom produto. Às vezes vem com algum grão partido mas a maioria fica ótima. Vale pelo preço quando está em promoção.' },
    ],
    relacionados: [
      { nome: 'Feijão Camil 1kg', preco: 5.49 },
      { nome: 'Feijão Preto Tio João 1kg', preco: 6.99 },
      { nome: 'Lentilha Yoki 500g', preco: 4.29 },
    ],
  },
  {
    slug: 'arroz-camil',
    imagem: '/images/icons/arroz.png',
    nome: 'Arroz Camil',
    nomeCurto: 'Arroz Camil 5kg',
    titulo: ['Arroz Camil Tipo 1', 'Longo Fino — 5kg'],
    categoria: 'Arroz & Grãos',
    breadcrumb: ['Alimentos', 'Arroz'],
    fabricante: 'Camil Alimentos S.A.',
    promocao: true,
    ofertas: [
      { mercado: 'super-mais', preco: 24.99, atualizado: 'Hoje, 08:30' },
      { mercado: 'bom-preco', preco: 27.49, atualizado: 'Ontem, 16:00' },
      { mercado: 'central', preco: 29.9, atualizado: 'Ontem, 14:22' },
      { mercado: 'atacadao', preco: 30.5, atualizado: '2 dias atrás' },
      { mercado: 'hipermais', preco: 31.9, atualizado: '3 dias atrás' },
    ],
    historico: {
      min: 20,
      max: 35,
      media: [32.8, 31.5, 29.9, 30.8, 28.5, 27.9, 27.49],
      minimo: [28.5, 27.9, 26.5, 26.8, 25.9, 25.2, 24.99],
    },
    ficha: [
      ['Marca', 'Camil Alimentos'],
      ['Peso líquido', '5 kg'],
      ['Tipo', 'Arroz Longo Fino Tipo 1'],
      ['Código de barras', '7896006755018'],
      ['Fabricante', 'Camil Alimentos S.A.'],
      ['Origem', 'Brasil – Rio Grande do Sul'],
      ['Categoria', 'Cereais e Grãos'],
      ['Validade', '24 meses'],
    ],
    descricao: [
      'O Arroz Camil Tipo 1 Longo Fino é um dos produtos mais tradicionais e consumidos nas mesas brasileiras. Com grãos selecionados, ele oferece textura solta e sabor suave, sendo ideal para acompanhar o cardápio do dia a dia.',
      'Cada pacote de 5 kg garante rendimento excepcional, com grãos uniformes que não empapam após o cozimento. Livre de aditivos artificiais, o produto mantém o sabor natural que o tornou referência no segmento.',
      'A embalagem com fechamento hermético mantém os grãos protegidos da umidade e insetos, preservando a qualidade por até 24 meses em local fresco e seco.',
    ],
    avaliacao: { nota: 4.5, distribuicao: [161, 49, 20, 10, 7] },
    avaliacoes: [
      { nome: 'Maria S.', nota: 5, data: '12 mai. 2025', texto: 'Arroz excelente, grãos soltinhos e saborosos. Comprei no Super Mais pelo preço que vi aqui no Mercadez e economizei bastante! Recomendo muito.' },
      { nome: 'Roberto A.', nota: 4, data: '28 abr. 2025', texto: 'Produto de qualidade. Sempre compro esta marca. Gostei de poder comparar os preços pela região antes de ir ao mercado.' },
      { nome: 'Juliana C.', nota: 5, data: '15 abr. 2025', texto: 'Arroz que não decepciona. Uso há anos. O Mercadez me ajudou a economizar R$ 5 por pacote simplesmente comparando os mercados próximos.' },
    ],
    relacionados: [
      { nome: 'Arroz Tio João 5kg', preco: 26.9 },
      { nome: 'Arroz Prato Fino 5kg', preco: 23.8 },
      { nome: 'Arroz Namorado 5kg', preco: 22.5 },
    ],
  },
  {
    slug: 'macarrao-renata',
    imagem: '/images/icons/macarrao.jpg',
    nome: 'Macarrão Renata',
    nomeCurto: 'Macarrão Renata Espaguete 500g',
    titulo: ['Macarrão Renata', 'Espaguete N.8 — 500g'],
    categoria: 'Massas & Macarrões',
    breadcrumb: ['Alimentos', 'Macarrão e Massas'],
    fabricante: 'J. Macêdo S.A. — Marca Renata',
    promocao: false,
    ofertas: [
      { mercado: 'super-mais', preco: 2.99, atualizado: 'Hoje, 07:50' },
      { mercado: 'bom-preco', preco: 3.29, atualizado: 'Ontem, 17:30' },
      { mercado: 'central', preco: 3.5, atualizado: 'Ontem, 11:20' },
      { mercado: 'atacadao', preco: 3.69, atualizado: '2 dias atrás' },
      { mercado: 'hipermais', preco: 3.9, atualizado: '3 dias atrás' },
    ],
    historico: {
      min: 2,
      max: 5,
      media: [4.5, 4.3, 4.2, 4.0, 3.8, 3.6, 3.47],
      minimo: [3.8, 3.6, 3.5, 3.4, 3.2, 3.1, 2.99],
    },
    ficha: [
      ['Marca', 'Renata (J. Macêdo)'],
      ['Peso líquido', '500 g'],
      ['Tipo', 'Espaguete Nº 8 c/ ovos'],
      ['Código de barras', '7896022200053'],
      ['Fabricante', 'J. Macêdo S.A.'],
      ['Origem', 'Brasil – Ceará'],
      ['Categoria', 'Massas e Macarrões'],
      ['Validade', '18 meses'],
    ],
    descricao: [
      'O Macarrão Renata Espaguete Nº 8 com Ovos é uma massa longa e fina, produzida com trigo selecionado e ovos inteiros, resultando em uma textura firme e sabor levemente enriquecido — o espaguete favorito das mesas brasileiras.',
      'Com tempo de cozimento de aproximadamente 10 minutos, a massa mantém o ponto "al dente" com facilidade, sendo ideal para molhos encorpados como bolonhesa, ao sugo ou ao alho e óleo.',
      'A embalagem de 500g rende aproximadamente 4 porções de 125g. A Renata é uma das marcas mais populares do Brasil, reconhecida por seu custo-benefício e qualidade consistente há décadas.',
    ],
    avaliacao: { nota: 4.4, distribuicao: [187, 78, 25, 13, 9] },
    avaliacoes: [
      { nome: 'Jebrito Grito', nota: 5, data: '20 mai. 2025', texto: 'Melhor espaguete custo-benefício do mercado! Fica al dente certinho e não gruda. Com o Mercadez encontrei pelo menor preço da região sem precisar sair de casa.' },
      { nome: 'Titi', nota: 4, data: '10 mai. 2025', texto: 'Macarrão bom, clássico. Uso há anos. Às vezes prefiro o tipo 8 porque fica mais grosso. Compro sempre que aparece promoção no Super Mais.' },
      { nome: 'Carlinha Vanessinha', nota: 5, data: '02 mai. 2025', texto: 'Perfeito para fazer aquele espaguete ao sugo do final de semana. Não quebra durante o cozimento e tem um sabor bem neutro que combina com qualquer molho.' },
    ],
    relacionados: [
      { nome: 'Macarrão Adria 500g', preco: 3.49 },
      { nome: 'Macarrão Barilla 500g', preco: 6.99 },
      { nome: 'Macarrão Galo 500g', preco: 3.19 },
    ],
    nutricional: {
      porcao: 'Por porção cozida de 80g (½ xícara)',
      itens: [
        ['Calorias', '96 kcal'],
        ['Carboidratos', '20 g'],
        ['Proteínas', '3,2 g'],
        ['Gorduras totais', '0,7 g'],
        ['Sódio', '0 mg'],
      ],
    },
  },
];

export const getProduto = (slug) => PRODUTOS.find((p) => p.slug === slug);

/** Derivações usadas por várias telas — calculadas, nunca digitadas à mão. */
export function resumoPrecos(produto) {
  const ordenadas = [...produto.ofertas].sort((a, b) => a.preco - b.preco);
  const melhor = ordenadas[0];
  const pior = ordenadas[ordenadas.length - 1];
  const media = ordenadas.reduce((s, o) => s + o.preco, 0) / ordenadas.length;
  return { ordenadas, melhor, pior, media, economia: pior.preco - melhor.preco };
}
