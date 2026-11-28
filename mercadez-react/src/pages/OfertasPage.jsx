import { useSearchParams } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { PRODUTOS } from '../data/produtos';
import { usePageTitle } from '../hooks/usePageTitle';
import OfertaCard from '../components/home/OfertaCard';
import Button from '../components/ui/Button';
import { Page } from '../components/ui/Container';
import EmptyState from '../components/ui/EmptyState';
import { PageHeading } from '../components/ui/Headings';
import Notice from '../components/ui/Notice';

export default function OfertasPage() {
  usePageTitle('Ofertas');
  const [params] = useSearchParams();
  const termo = (params.get('q') ?? '').trim();
  const produtos = termo ? PRODUTOS.filter((p) => p.nomeCurto.toLowerCase().includes(termo.toLowerCase())) : PRODUTOS;

  return (
    <Page width="xl">
      <PageHeading
        title="Promoções do dia"
        subtitle={termo ? `Resultados para “${termo}”` : 'Região do Alto Tietê — preços atualizados hoje'}
      />

      {produtos.length ? (
        <div className="flex flex-col gap-6">
          {produtos.map((p) => <OfertaCard key={p.slug} produto={p} />)}
        </div>
      ) : (
        <EmptyState
          icon="search"
          title="Nenhum produto encontrado"
          action={<Button to={ROUTES.ofertas} variant="outline">Ver todas as ofertas</Button>}
        >
          Não achamos nada para “{termo}”. Tente outro nome ou veja todas as ofertas.
        </EmptyState>
      )}

      <Notice tone="warning" className="mt-8">
        Os nomes de supermercados e produtos usados neste site são fictícios e servem apenas para demonstração. Saiba mais na página Sobre.
      </Notice>
    </Page>
  );
}
