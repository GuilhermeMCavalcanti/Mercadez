import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuth } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { listasApi } from '../services/mercadez';
import ListaTabela from '../components/listas/ListaTabela';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import EmptyState, { ErrorState } from '../components/ui/EmptyState';
import { PageHeading } from '../components/ui/Headings';
import Icon from '../components/ui/Icon';
import Notice from '../components/ui/Notice';
import Skeleton from '../components/ui/Skeleton';

export default function ListasPage() {
  usePageTitle('Minhas listas');
  const { usuario, token, sair } = useAuth();
  const navigate = useNavigate();
  const [itens, setItens] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [removendoId, setRemovendoId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const carregar = useCallback(async () => {
    setStatus('loading');
    try {
      const dados = await listasApi.listar(token);
      setItens(Array.isArray(dados) ? dados : []);
      setStatus('ready');
    } catch (err) {
      if (err.status === 401) {
        sair();
        navigate(ROUTES.login);
        return;
      }
      setStatus('error');
    }
  }, [token, sair, navigate]);

  useEffect(() => {
    if (usuario) carregar();
  }, [usuario, carregar]);

  const excluir = async (id) => {
    if (!window.confirm('Remover este produto da lista?')) return;
    setRemovendoId(id);
    setFeedback(null);
    try {
      await listasApi.remover(id, token);
      await carregar();
    } catch {
      setFeedback('Não foi possível remover o produto. Tente novamente.');
    } finally {
      setRemovendoId(null);
    }
  };

  const nome = usuario?.nome?.split(' ')[0];

  return (
    <Page width="lg">
      <PageHeading title="Minhas listas" subtitle="Gerencie seus produtos e acompanhe preços." />

      {!usuario ? (
        <Card pad="lg">
          <EmptyState
            icon="lock"
            title="Faça login para ver suas listas"
            action={<Button to={ROUTES.login}>Entrar na minha conta</Button>}
          >
            Você precisa estar logado para gerenciar seus produtos.
          </EmptyState>
        </Card>
      ) : (
        <Card pad="lg">
          <Card.Header className="mb-6">
            <div>
              <Card.Title>{nome ? `Lista de ${nome}` : 'Minha lista'}</Card.Title>
              {status === 'ready' && (
                <Badge tone="brand" className="mt-1.5">{itens.length} {itens.length === 1 ? 'item' : 'itens'}</Badge>
              )}
            </div>
            <Button to={ROUTES.produtoNovo} leftIcon={<Icon name="tag" size={18} />}>Adicionar produto</Button>
          </Card.Header>

          {feedback && <Notice tone="error" className="mb-4">{feedback}</Notice>}

          {status === 'loading' && (
            <div role="status" aria-label="Carregando lista" className="flex flex-col gap-3">
              <Skeleton className="h-14" /><Skeleton className="h-14" /><Skeleton className="h-14" />
            </div>
          )}
          {status === 'error' && <ErrorState onRetry={carregar}>Não conseguimos buscar sua lista agora.</ErrorState>}
          {status === 'ready' && !itens.length && (
            <EmptyState
              icon="cart"
              title="Sua lista está vazia"
              action={<Button to={ROUTES.produtoNovo}>Adicionar o primeiro produto</Button>}
            >
              Cadastre produtos para acompanhar preços e organizar suas compras.
            </EmptyState>
          )}
          {status === 'ready' && itens.length > 0 && (
            <ListaTabela itens={itens} removendoId={removendoId} onEditar={(id) => navigate(`${ROUTES.produtoNovo}?id=${id}`)} onExcluir={excluir} />
          )}
        </Card>
      )}
    </Page>
  );
}
