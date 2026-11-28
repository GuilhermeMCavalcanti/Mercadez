/** Rotas nomeadas: nenhum <Link> usa string solta. */
export const ROUTES = {
  home: '/',
  ofertas: '/ofertas',
  comparacao: '/comparacao',
  listas: '/listas',
  produtoNovo: '/listas/produto',
  login: '/login',
  perfil: '/perfil',
  sobre: '/sobre',
  faleConosco: '/fale-conosco',
  afiliado: '/afiliado',
  categorias: '/categorias',
  notificacoes: '/notificacoes',
  produto: (slug) => `/produto/${slug}`,
};
