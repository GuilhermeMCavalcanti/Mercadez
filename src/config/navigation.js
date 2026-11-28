import { ROUTES } from './routes';

/**
 * Navegação como dado. Header, NavMenu, MobileDrawer e Footer leem SOMENTE daqui.
 * Para adicionar/remover um link do site, altere apenas este arquivo.
 */
export const NAV_MAIN = [
  { label: 'Produtos', to: ROUTES.ofertas },
  { label: 'Comparacao', to: ROUTES.comparacao },
  { label: 'Listas', to: ROUTES.listas },
  { label: 'Fale conosco', to: ROUTES.faleConosco },
];

/** Chamada principal para lojistas */
export const NAV_CTA = { label: 'Seja afiliado', to: ROUTES.afiliado };

/** Conta: o item exibido depende da sessão */
export const NAV_ACCOUNT = {
  guest: { label: 'Entrar', to: ROUTES.login },
  user: { label: 'Meu perfil', to: ROUTES.perfil },
};

export const FOOTER_COLUMNS = [
  {
    title: 'Explorar',
    links: [
      { label: 'Produtos', to: ROUTES.ofertas },
      { label: 'Minhas listas', to: ROUTES.listas },
      { label: 'Entrar / Cadastrar', to: ROUTES.login },
    ],
  },
  {
    title: 'Mercadez',
    links: [
      { label: 'Sobre nós', to: ROUTES.sobre },
      { label: 'Seja afiliado', to: ROUTES.afiliado },
      { label: 'Fale conosco', to: ROUTES.faleConosco },
    ],
  },
];
