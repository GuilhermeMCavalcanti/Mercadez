import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatarPreco, parsePreco } from '../lib/format';
import { nonNegativeNumber, positiveNumber, required } from '../lib/validators';
import { listasApi } from '../services/mercadez';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { PageHeading } from '../components/ui/Headings';
import Notice from '../components/ui/Notice';
import Skeleton from '../components/ui/Skeleton';
import TextField from '../components/ui/TextField';

const precoValido = (msg = 'Informe um preço válido. Ex: 29,00') => (v) => positiveNumber(msg)(parsePreco(v));

/** Cadastra um produto; com ?id=… edita o produto existente. */
export default function CadastroProdutoPage() {
  const { token, usuario } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get('id');
  const [carregando, setCarregando] = useState(!!id);
  const [erroCarga, setErroCarga] = useState(false);
  usePageTitle(id ? 'Editar produto' : 'Adicionar produto');

  const form = useForm({
    idPrefix: 'prod-',
    initial: { nome: '', tags: '', preco: '', quantidade: '' },
    rules: {
      nome: [required('Informe o nome do produto.')],
      preco: [required('Informe o preço.'), precoValido()],
      quantidade: [nonNegativeNumber('Informe a quantidade.')],
    },
    onSubmit: async (v) => {
      // ⚠ Nomes dos campos do payload assumidos a partir das colunas de /listas.
      const payload = { nome: v.nome.trim(), tags: v.tags.trim(), preco: parsePreco(v.preco), quantidade: Number(v.quantidade) };
      if (id) await listasApi.atualizar(id, payload, token);
      else await listasApi.criar(payload, token);
      navigate(ROUTES.listas);
    },
  });

  const { setValues } = form;
  useEffect(() => {
    if (!id) return;
    setCarregando(true);
    setErroCarga(false);
    listasApi
      .buscar(id, token)
      .then((p) =>
        setValues({
          nome: p.nome ?? '',
          tags: Array.isArray(p.tags) ? p.tags.join(', ') : p.tags ?? '',
          preco: p.preco != null ? formatarPreco(p.preco) : '',
          quantidade: String(p.quantidade ?? ''),
        }),
      )
      .catch(() => setErroCarga(true))
      .finally(() => setCarregando(false));
  }, [id, token, setValues]);

  return (
    <Page width="md">
      <PageHeading title={id ? 'Editar produto' : 'Adicionar produto'} subtitle="Preencha as informações do produto." />
      <Card pad="lg">
        {!usuario && <Notice tone="warning" className="mb-5">Faça login para salvar produtos na sua lista.</Notice>}
        {erroCarga && <Notice tone="error" className="mb-5">Não foi possível carregar os dados deste produto.</Notice>}

        {carregando ? (
          <div role="status" aria-label="Carregando produto" className="flex flex-col gap-4">
            <Skeleton className="h-11" /><Skeleton className="h-11" /><Skeleton className="h-11" />
          </div>
        ) : (
          <form onSubmit={form.handleSubmit} noValidate>
            <TextField label="Nome do produto" placeholder="Informe um nome" {...form.bind('nome')} />
            <TextField label="Tags" hint="Separe por vírgula. Ex: eletrônicos, oferta, importado" placeholder="oferta, importado" {...form.bind('tags')} />
            <TextField label="Preço (R$)" placeholder="29,00" inputMode="decimal" {...form.bind('preco')} />
            <TextField label="Quantidade" type="number" min="0" placeholder="0" wrapperClassName="mb-6" {...form.bind('quantidade')} />
            {form.status && <Notice tone={form.status.type} className="mb-4">{form.status.message}</Notice>}
            <div className="flex gap-3 max-sm:flex-col">
              <Button to={ROUTES.listas} variant="outline" size="lg" className="sm:flex-1">Voltar</Button>
              <Button type="submit" size="lg" isLoading={form.submitting} disabled={!usuario} className="sm:flex-[2]">
                {id ? 'Salvar alterações' : 'Cadastrar produto'}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </Page>
  );
}
