import { ROUTES } from '../config/routes';
import { usePageTitle } from '../hooks/usePageTitle';
import Button from '../components/ui/Button';
import { Page } from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';

/** Destino das rotas citadas no perfil (/categorias, /notificacoes) que ainda não têm tela. */
export default function EmBrevePage({ titulo = 'Em breve' }) {
  usePageTitle(titulo);
  return (
    <Page width="sm">
      <EmptyState headingAs="h1" icon="wrench" title={`${titulo}: em construção`} action={<Button to={ROUTES.home}>Voltar ao início</Button>}>
        Estamos preparando esta página. Volte em breve!
      </EmptyState>
    </Page>
  );
}
