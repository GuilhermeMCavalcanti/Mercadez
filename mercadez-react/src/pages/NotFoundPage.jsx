import { ROUTES } from '../config/routes';
import { usePageTitle } from '../hooks/usePageTitle';
import Button from '../components/ui/Button';
import { Page } from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';

export default function NotFoundPage() {
  usePageTitle('Página não encontrada');
  return (
    <Page width="sm">
      <EmptyState headingAs="h1" icon="compass" title="Página não encontrada" action={<Button to={ROUTES.home}>Voltar ao início</Button>}>
        O endereço que você tentou acessar não existe.
      </EmptyState>
    </Page>
  );
}
