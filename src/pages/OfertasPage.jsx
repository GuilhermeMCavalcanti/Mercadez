import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { produtosApi } from '../services/mercadez';
import { brl } from '../lib/format';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import EmptyState, { ErrorState } from '../components/ui/EmptyState';
import { PageHeading } from '../components/ui/Headings';
import Icon from '../components/ui/Icon';
import { Input } from '../components/ui/Input';
import Skeleton from '../components/ui/Skeleton';
import Spinner from '../components/ui/Spinner';

const TAMANHO_PAGINA = 30;
const DELAY_BUSCA_MS = 350;
const DELAY_SUGESTOES_MS = 500;
const RECENTES_CHAVE = 'mercadez_buscas_recentes';
const MAX_RECENTES = 8;

function lerRecentes() {
  try {
    return JSON.parse(localStorage.getItem(RECENTES_CHAVE) || '[]');
  } catch {
    return [];
  }
}

function salvarRecentes(lista) {
  localStorage.setItem(RECENTES_CHAVE, JSON.stringify(lista));
}

function ChipRow({ children }) {
  return (
    <div className="flex flex-wrap gap-2 px-1">
      {children}
    </div>
  );
}

function Chip({ label, onClick, active = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'inline-flex h-8 items-center rounded-pill border px-3 text-sm font-semibold transition-colors',
        active
          ? 'border-brand-600 bg-brand-100 text-brand-800'
          : 'border-line bg-surface text-body hover:border-brand-600 hover:bg-brand-50',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

function ProdutoCardSkeleton() {
  return (
    <Card pad="none" className="flex items-center gap-4 p-4">
      <Skeleton className="h-14 w-14 shrink-0 rounded-control" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-4 w-1/4" />
      </div>
    </Card>
  );
}

export default function OfertasPage() {
  usePageTitle('Produtos');

  const [searchParams] = useSearchParams();
  const buscaInicial = (searchParams.get('q') ?? '').trim();

  const [busca, setBusca] = useState(buscaInicial);
  const [termo, setTermo] = useState(buscaInicial);

  const [ordem, setOrdem] = useState(0); // 0 = padrao, 1 = menor preco, 2 = maior preco
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [mercado, setMercado] = useState('');
  const [categoria, setCategoria] = useState('');
  const [minimo, setMinimo] = useState('');
  const [maximo, setMaximo] = useState('');
  const [filtrosAtivos, setFiltrosAtivos] = useState({ mercado: '', categoria: '', minimo: '', maximo: '' });

  const [recentes, setRecentes] = useState(lerRecentes);
  const [sugestoes, setSugestoes] = useState([]);

  const [produtos, setProdutos] = useState([]);
  const [offset, setOffset] = useState(0);
  const [temMais, setTemMais] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [erro, setErro] = useState(null);

  const debounceRef = useRef(null);
  const sugestaoRef = useRef(null);
  const abortRef = useRef(null);

  const pesquisaAtiva =
    termo.length >= 2 ||
    filtrosAtivos.mercado ||
    filtrosAtivos.categoria ||
    filtrosAtivos.minimo ||
    filtrosAtivos.maximo;

  const ordemApi = ordem === 2 ? 'maior' : 'menor';

  function registrarBusca(valor) {
    if (!valor || valor.length < 2) return;
    const novos = [valor, ...recentes.filter((r) => r.toLowerCase() !== valor.toLowerCase())].slice(
      0,
      MAX_RECENTES,
    );
    setRecentes(novos);
    salvarRecentes(novos);
  }

  // Debounce do campo de busca
  function handleBuscaChange(valor) {
    setBusca(valor);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setTermo(valor.trim()), DELAY_BUSCA_MS);
  }

  // Sugestoes com debounce separado
  useEffect(() => {
    setSugestoes([]);
    if (termo.length < 2) return;
    clearTimeout(sugestaoRef.current);
    sugestaoRef.current = setTimeout(async () => {
      const lista = await produtosApi.sugestoes(termo);
      setSugestoes(lista.slice(0, 5));
    }, DELAY_SUGESTOES_MS);
    return () => clearTimeout(sugestaoRef.current);
  }, [termo]);

  const carregarPagina = useCallback(
    async (posicao, signal) => {
      if (pesquisaAtiva) {
        return produtosApi.buscar({
          q: termo,
          limit: TAMANHO_PAGINA,
          offset: posicao,
          mercado: filtrosAtivos.mercado || undefined,
          categoria: filtrosAtivos.categoria || undefined,
          preco_min: filtrosAtivos.minimo ? Number(filtrosAtivos.minimo.replace(',', '.')) : undefined,
          preco_max: filtrosAtivos.maximo ? Number(filtrosAtivos.maximo.replace(',', '.')) : undefined,
          ordem: ordemApi,
        });
      }
      return produtosApi.destaques({ limit: TAMANHO_PAGINA, offset: posicao });
    },
    [pesquisaAtiva, termo, filtrosAtivos, ordemApi],
  );

  // Carga inicial / quando os filtros mudam
  useEffect(() => {
    if (abortRef.current) abortRef.current();
    let cancelado = false;
    abortRef.current = () => { cancelado = true; };

    setErro(null);
    setProdutos([]);
    setOffset(0);
    setTemMais(false);
    setCarregando(true);

    carregarPagina(0)
      .then((lote) => {
        if (cancelado) return;
        setProdutos(lote);
        setOffset(lote.length);
        setTemMais(lote.length === TAMANHO_PAGINA);
      })
      .catch((e) => {
        if (cancelado) return;
        setErro(e?.message ?? 'Erro ao carregar produtos.');
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => { cancelado = true; };
  }, [carregarPagina]);

  async function carregarMais() {
    if (carregandoMais || !temMais) return;
    setCarregandoMais(true);
    setErro(null);
    try {
      const lote = await carregarPagina(offset);
      const novos = lote.filter((p) => !produtos.some((e) => e.id === p.id));
      setProdutos((prev) => [...prev, ...novos]);
      setOffset((prev) => prev + lote.length);
      setTemMais(lote.length === TAMANHO_PAGINA && novos.length > 0);
    } catch (e) {
      setErro(e?.message ?? 'Erro ao carregar mais produtos.');
    } finally {
      setCarregandoMais(false);
    }
  }

  // Ordenacao local para o modo destaque (pesquisa ja vem ordenada pela API)
  const exibidos =
    pesquisaAtiva
      ? produtos
      : ordem === 1
        ? [...produtos].sort((a, b) => Number(a.preco) - Number(b.preco))
        : ordem === 2
          ? [...produtos].sort((a, b) => Number(b.preco) - Number(a.preco))
          : produtos;

  const minimoValido =
    !minimo || (Number(minimo.replace(',', '.')) >= 0 && !isNaN(Number(minimo.replace(',', '.'))));
  const maximoValido =
    !maximo || (Number(maximo.replace(',', '.')) >= 0 && !isNaN(Number(maximo.replace(',', '.'))));
  const faixaValida =
    minimoValido &&
    maximoValido &&
    (!minimo || !maximo || Number(minimo.replace(',', '.')) <= Number(maximo.replace(',', '.')));

  function aplicarFiltros() {
    setFiltrosAtivos({ mercado: mercado.trim(), categoria: categoria.trim(), minimo: minimo.trim(), maximo: maximo.trim() });
    setFiltrosAbertos(false);
  }

  function limparFiltros() {
    setMercado('');
    setCategoria('');
    setMinimo('');
    setMaximo('');
    setFiltrosAtivos({ mercado: '', categoria: '', minimo: '', maximo: '' });
    setFiltrosAbertos(false);
  }

  const subtitulo = pesquisaAtiva && termo
    ? `Resultados para "${termo}"`
    : 'Produtos dos supermercados da regiao';

  return (
    <Page width="xl">
      <PageHeading title="Produtos" subtitle={subtitulo} />

      {/* Campo de busca */}
      <div className="relative mb-3">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted">
          <Icon name="search" size={18} />
        </span>
        <Input
          type="search"
          value={busca}
          onChange={(e) => handleBuscaChange(e.target.value)}
          placeholder="Buscar produtos"
          className="pl-10"
          aria-label="Buscar produtos"
        />
      </div>

      {/* Chips de buscas recentes ou sugestoes */}
      {busca.trim().length < 2 && recentes.length > 0 && (
        <ChipRow>
          {recentes.map((r) => (
            <Chip
              key={r}
              label={r}
              onClick={() => {
                setBusca(r);
                setTermo(r);
              }}
            />
          ))}
        </ChipRow>
      )}
      {busca.trim().length >= 2 && sugestoes.length > 0 && (
        <ChipRow>
          {sugestoes.map((s) => (
            <Chip
              key={s}
              label={s}
              onClick={() => {
                setBusca(s);
                setTermo(s);
                registrarBusca(s);
              }}
            />
          ))}
        </ChipRow>
      )}

      {/* Botao de filtros */}
      <div className="mt-3 mb-1">
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<Icon name="tag" size={15} />}
          onClick={() => setFiltrosAbertos((v) => !v)}
        >
          {filtrosAbertos ? 'Ocultar filtros' : 'Filtrar por mercado, categoria e preco'}
        </Button>
      </div>

      {/* Painel de filtros */}
      {filtrosAbertos && (
        <Card pad="sm" tone="outlined" className="mb-4 flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm font-semibold text-strong">
              Mercado ou cidade
              <Input
                value={mercado}
                onChange={(e) => setMercado(e.target.value)}
                placeholder="Ex.: Poa"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold text-strong">
              Categoria
              <Input
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                placeholder="Ex.: bebidas"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-sm font-semibold text-strong">
              Preco minimo (R$)
              <Input
                value={minimo}
                onChange={(e) => setMinimo(e.target.value)}
                placeholder="0,00"
                invalid={!minimoValido}
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold text-strong">
              Preco maximo (R$)
              <Input
                value={maximo}
                onChange={(e) => setMaximo(e.target.value)}
                placeholder="999,99"
                invalid={!maximoValido}
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={aplicarFiltros} disabled={!faixaValida}>
              Aplicar
            </Button>
            <Button size="sm" variant="ghost" onClick={limparFiltros}>
              Limpar filtros
            </Button>
          </div>
        </Card>
      )}

      {/* Chips de ordenacao */}
      <ChipRow>
        {['Todos', 'Menor preco', 'Maior preco'].map((nome, i) => (
          <Chip key={nome} label={nome} active={ordem === i} onClick={() => setOrdem(i)} />
        ))}
      </ChipRow>

      {/* Contagem */}
      <p className="mt-3 mb-2 text-sm text-muted">
        {carregando ? 'Buscando produtos...' : `${exibidos.length} produto${exibidos.length !== 1 ? 's' : ''} exibido${exibidos.length !== 1 ? 's' : ''}`}
      </p>

      {/* Lista */}
      {carregando && exibidos.length === 0 ? (
        <div className="flex flex-col gap-3" aria-busy="true" aria-label="Carregando produtos">
          {Array.from({ length: 6 }).map((_, i) => <ProdutoCardSkeleton key={i} />)}
        </div>
      ) : erro && exibidos.length === 0 ? (
        <ErrorState onRetry={() => { setErro(null); setCarregando(true); carregarPagina(0).then((lote) => { setProdutos(lote); setOffset(lote.length); setTemMais(lote.length === TAMANHO_PAGINA); }).catch((e) => setErro(e?.message ?? 'Erro.')).finally(() => setCarregando(false)); }}>
          {erro}
        </ErrorState>
      ) : exibidos.length === 0 ? (
        <EmptyState
          icon="search"
          title="Nenhum produto encontrado"
          action={
            pesquisaAtiva ? (
              <Button variant="outline" onClick={() => { setBusca(''); setTermo(''); limparFiltros(); }}>
                Ver todos os produtos
              </Button>
            ) : null
          }
        >
          {pesquisaAtiva
            ? `Nenhum resultado para "${termo}". Tente outro nome ou ajuste os filtros.`
            : 'Nenhum produto com foto disponivel nos destaques.'}
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-3">
          {exibidos.map((produto) => (
            <Card key={produto.id} as="article" pad="none" lift className="flex items-center gap-4 overflow-hidden p-4">
              {produto.imagemUrl ? (
                <img
                  src={produto.imagemUrl}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-control object-contain"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-control bg-sunken text-faint">
                  <Icon name="tag" size={24} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-extrabold text-strong">{produto.nomeProduto}</p>
                <p className="text-sm text-muted">{produto.mercado}</p>
                {produto.tags && (
                  <p className="mt-0.5 truncate text-xs text-faint">{produto.tags}</p>
                )}
                <p className="mt-1 text-base font-extrabold text-brand-700">{brl(produto.preco)}</p>
              </div>
              <Icon name="chevronRight" size={20} className="shrink-0 text-brand-600" />
            </Card>
          ))}

          {/* Carregar mais */}
          {(temMais || carregandoMais || (erro && exibidos.length > 0)) && (
            <div className="flex justify-center py-4">
              {carregandoMais ? (
                <Spinner size={24} className="text-brand-600" />
              ) : erro ? (
                <Button variant="outline" size="sm" leftIcon={<Icon name="refresh" size={16} />} onClick={() => { setErro(null); carregarMais(); }}>
                  Tentar novamente
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={carregarMais}>
                  Carregar mais
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Badge de economia — exibido apenas quando ha resultados e ha filtros de preco ou busca */}
      {pesquisaAtiva && exibidos.length > 0 && (
        <div className="mt-4 flex justify-center">
          <Badge tone="success" variant="soft">
            {exibidos.length} produto{exibidos.length !== 1 ? 's' : ''} encontrado{exibidos.length !== 1 ? 's' : ''}
          </Badge>
        </div>
      )}
    </Page>
  );
}
