import { useRef, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { comparacaoApi } from '../services/mercadez';
import { brl } from '../lib/format';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import EmptyState, { ErrorState } from '../components/ui/EmptyState';
import { PageHeading } from '../components/ui/Headings';
import Icon from '../components/ui/Icon';
import { Input } from '../components/ui/Input';
import Skeleton from '../components/ui/Skeleton';
import Spinner from '../components/ui/Spinner';

/** Remove acentos e caracteres especiais para agrupamento. */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function ProdutoCardSkeleton() {
  return (
    <Card pad="none" className="flex items-center gap-4 p-4">
      <Skeleton className="h-16 w-16 shrink-0 rounded-control" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </Card>
  );
}

function FotoProduto({ url, alt }) {
  if (url) {
    return (
      <img
        src={url}
        alt={alt}
        className="h-full w-full object-contain p-1"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center text-faint">
      <Icon name="tag" size={28} />
    </div>
  );
}

/** Painel de comparacao de precos de um produto selecionado. */
function PainelComparacao({ grupo, onVoltar }) {
  const ordenados = Object.values(
    grupo.reduce((acc, p) => {
      const chave = normalizar(p.mercado);
      if (!acc[chave] || Number(p.preco) < Number(acc[chave].preco)) {
        acc[chave] = p;
      }
      return acc;
    }, {}),
  ).sort((a, b) => Number(a.preco) - Number(b.preco));

  const imagem = grupo.find((p) => p.imagemUrl)?.imagemUrl ?? null;
  const nomeProduto = grupo[0].nomeProduto;
  const menorPreco = Number(ordenados[0].preco);
  const maiorPreco = Number(ordenados[ordenados.length - 1].preco);
  const economia = maiorPreco - menorPreco;

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={onVoltar}
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
        Voltar aos resultados
      </button>

      <Card pad="none" tone="default">
        <div className="p-5">
          {/* Cabecalho do produto */}
          <div className="flex items-center gap-4">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-card bg-brand-50">
              <FotoProduto url={imagem} alt={nomeProduto} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-strong">{nomeProduto}</p>
              <p className="mt-0.5 text-xs text-muted">Menor preco encontrado</p>
              <p className="mt-1 text-2xl font-extrabold text-success">{brl(menorPreco)}</p>
            </div>
          </div>

          {/* Bloco de economia */}
          {ordenados.length > 1 && (
            <div className="mt-5 rounded-card bg-success-soft px-4 py-3">
              <p className="text-xs font-semibold text-success-ink">Economia de ate</p>
              <p className="text-2xl font-extrabold text-success">{brl(economia)}</p>
              <p className="mt-0.5 text-xs text-muted">Comparando o menor e o maior preco encontrado.</p>
            </div>
          )}

          <hr className="my-5 border-line" />

          {/* Lista de precos por loja */}
          <p className="font-extrabold text-strong">Precos encontrados por unidade</p>
          <p className="mb-3 text-sm text-muted">
            {ordenados.length} unidade{ordenados.length !== 1 ? 's' : ''} encontrada{ordenados.length !== 1 ? 's' : ''}
          </p>

          <ul className="flex flex-col divide-y divide-line">
            {ordenados.map((produto, indice) => (
              <li key={produto.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-strong truncate">{produto.mercado}</p>
                  {indice === 0 && ordenados.length > 1 && (
                    <p className="text-xs font-semibold text-success">Melhor preco encontrado</p>
                  )}
                </div>
                <p className={[
                  'shrink-0 font-extrabold text-base',
                  indice === 0 ? 'text-success' : 'text-strong',
                ].join(' ')}>
                  {brl(produto.preco)}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-muted">
            {ordenados.length === 1
              ? 'Este produto foi encontrado em apenas uma unidade. Outros supermercados podem cadastra-lo futuramente.'
              : 'Valores das unidades encontradas na API. Os precos podem sofrer alteracoes.'}
          </p>
        </div>
      </Card>
    </div>
  );
}

export default function ComparacaoPage() {
  usePageTitle('Comparacao de precos');

  const [busca, setBusca] = useState('');
  const [grupos, setGrupos] = useState([]);
  const [pesquisou, setPesquisou] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  // chave normalizada do grupo selecionado na lista
  const [selecionado, setSelecionado] = useState(null);

  // resultado de /produtos/{id}/comparacao
  const [grupoComparacao, setGrupoComparacao] = useState(null);
  const [carregandoComparacao, setCarregandoComparacao] = useState(false);

  const abortRef = useRef(null);

  async function pesquisar() {
    const termo = busca.trim();
    const termos = normalizar(termo).split(' ').filter(Boolean);
    if (termos.length === 0) {
      setErro('Digite o nome de um produto para pesquisar.');
      return;
    }

    if (abortRef.current) abortRef.current();
    let cancelado = false;
    abortRef.current = () => { cancelado = true; };

    setCarregando(true);
    setErro(null);
    setPesquisou(true);
    setGrupoComparacao(null);
    setSelecionado(null);
    setGrupos([]);

    try {
      const produtos = await comparacaoApi.buscarTodos(termo);
      if (cancelado) return;

      const agrupado = produtos.reduce((acc, p) => {
        const chave = normalizar(p.nomeProduto);
        if (!acc[chave]) acc[chave] = [];
        acc[chave].push(p);
        return acc;
      }, {});

      const lista = Object.entries(agrupado).sort(([, a], [, b]) =>
        a[0].nomeProduto.localeCompare(b[0].nomeProduto, 'pt-BR'),
      );

      setGrupos(lista);
    } catch (e) {
      if (cancelado) return;
      setErro('Nao foi possivel pesquisar: ' + (e?.message ?? 'erro de conexao'));
    } finally {
      if (!cancelado) setCarregando(false);
    }
  }

  async function comparar(id) {
    setCarregandoComparacao(true);
    setErro(null);
    setGrupoComparacao(null);
    try {
      const resultado = await comparacaoApi.compararPorId(id);
      if (!resultado || resultado.length === 0) {
        setErro('Nenhuma oferta disponivel para este produto.');
        return;
      }
      setGrupoComparacao(resultado);
    } catch (e) {
      setErro('Falha na comparacao: ' + (e?.message ?? 'erro de conexao'));
    } finally {
      setCarregandoComparacao(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') pesquisar();
  }

  const mostraComparacao = grupoComparacao && grupoComparacao.length > 0;

  return (
    <Page width="md">
      <PageHeading
        title="Comparar precos"
        subtitle="Pesquise no catalogo, escolha um produto e compare os precos encontrados."
      />

      {/* Campo de busca + botao */}
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted">
            <Icon name="search" size={18} />
          </span>
          <Input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ex.: arroz camil"
            disabled={carregando}
            className="pl-10"
            aria-label="Qual produto voce procura"
          />
        </div>
        <Button
          onClick={pesquisar}
          disabled={carregando || busca.trim().length === 0}
          isLoading={carregando}
          block
        >
          {carregando ? 'Pesquisando...' : 'Buscar produtos'}
        </Button>
      </div>

      {/* Conteudo */}
      {carregando ? (
        <div className="flex flex-col gap-3" aria-busy="true" aria-label="Carregando resultados">
          <p className="text-center text-sm text-muted">Consultando os precos dos supermercados...</p>
          {Array.from({ length: 4 }).map((_, i) => <ProdutoCardSkeleton key={i} />)}
        </div>
      ) : carregandoComparacao ? (
        <div className="flex flex-col items-center gap-4 py-16" aria-busy="true">
          <Spinner size={32} className="text-brand-600" />
          <p className="text-sm text-muted">Carregando comparacao de precos...</p>
        </div>
      ) : erro ? (
        <ErrorState onRetry={pesquisou ? pesquisar : undefined}>
          {erro}
        </ErrorState>
      ) : mostraComparacao ? (
        <PainelComparacao
          grupo={grupoComparacao}
          onVoltar={() => { setGrupoComparacao(null); setSelecionado(null); }}
        />
      ) : !pesquisou ? (
        <EmptyState icon="search" title="Nenhuma pesquisa realizada">
          Digite um produto e clique em Buscar produtos.
        </EmptyState>
      ) : grupos.length === 0 ? (
        <EmptyState icon="search" title="Nenhum produto encontrado">
          Tente pesquisar pelo nome ou pela marca do produto.
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted">
            {grupos.length} produto{grupos.length !== 1 ? 's' : ''} exibido{grupos.length !== 1 ? 's' : ''} — refine a busca se necessario
          </p>

          {grupos.map(([chave, grupo]) => {
            const escolhido = selecionado === chave;
            const foto = grupo.find((p) => p.imagemUrl)?.imagemUrl ?? null;
            const lojas = new Set(grupo.map((p) => normalizar(p.mercado))).size;
            const menorPreco = Math.min(...grupo.map((p) => Number(p.preco)));

            return (
              <Card
                key={chave}
                as="article"
                pad="none"
                tone={escolhido ? 'brand' : 'default'}
                className="cursor-pointer transition-colors"
                onClick={() => setSelecionado(escolhido ? null : chave)}
              >
                <div className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-card bg-brand-50">
                      <FotoProduto url={foto} alt={grupo[0].nomeProduto} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-extrabold text-strong">{grupo[0].nomeProduto}</p>
                      <p className="mt-0.5 text-sm font-semibold text-success">
                        A partir de {brl(menorPreco)}
                      </p>
                      <p className="text-xs text-muted">
                        Encontrado nesta busca em {lojas} unidade{lojas !== 1 ? 's' : ''}
                      </p>
                      <p className="text-xs text-faint">
                        {escolhido ? 'Produto selecionado' : 'Clique para selecionar'}
                      </p>
                    </div>
                    <Icon
                      name="chevronRight"
                      size={20}
                      className={['shrink-0 transition-transform', escolhido ? 'rotate-90 text-brand-700' : 'text-brand-600'].join(' ')}
                    />
                  </div>

                  {escolhido && (
                    <div className="mt-4">
                      <Button
                        block
                        onClick={(e) => { e.stopPropagation(); comparar(grupo[0].id); }}
                      >
                        Comparar precos
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </Page>
  );
}
