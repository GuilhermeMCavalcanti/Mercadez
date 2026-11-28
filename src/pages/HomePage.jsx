import { useEffect, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { brl } from '../lib/format';
import { ofertasApi, produtosApi } from '../services/mercadez';

import Atalhos from '../components/home/Atalhos';
import Hero from '../components/home/Hero';
import ProdutoTile from '../components/home/ProdutoTile';

import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Container from '../components/ui/Container';
import { SectionHeading } from '../components/ui/Headings';
import Skeleton from '../components/ui/Skeleton';

const CATEGORIAS = [
  'Frutas e Verduras',
  'Doces e Chocolates',
  'Carnes e Peixes',
  'Laticínios frescos',
];

function Destaque({ label, valor, detalhe }) {
  return (
    <div className="flex min-w-36 flex-1 flex-col gap-1 rounded-card bg-sunken p-4">
      <span className="text-sm text-muted">
        {label}
      </span>

      <strong className="text-2xl font-extrabold text-strong">
        {valor}
      </strong>

      <span className="text-sm text-body">
        {detalhe}
      </span>
    </div>
  );
}

function DestaqueSkeleton() {
  return (
    <div className="flex min-w-36 flex-1 flex-col gap-2 rounded-card bg-sunken p-4">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-7 w-28" />
      <Skeleton className="h-3 w-36" />
    </div>
  );
}

function ProdutoSkeleton() {
  return (
    <Card pad="none" className="overflow-hidden">
      <Skeleton className="h-44 w-full" />

      <div className="flex flex-col gap-3 p-5">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-24" />
      </div>
    </Card>
  );
}

export default function HomePage() {
  usePageTitle('');

  const [apiProdutos, setApiProdutos] = useState([]);

  const [carregando, setCarregando] = useState(true);

  const [erro, setErro] = useState(null);

  const [tentativa, setTentativa] = useState(0);

  const [resumo, setResumo] = useState(null);

  const [resumoCarregando, setResumoCarregando] =
    useState(true);

  useEffect(() => {
    let ativo = true;

    const controller = new AbortController();

    async function carregarProdutos() {
      setCarregando(true);
      setErro(null);

      try {
        const lista = await produtosApi.destaques({
          limit: 5,
          offset: 0,
          signal: controller.signal,
        });

        if (!ativo) return;

        console.log(
          '[Mercadez] Produtos recebidos:',
          lista
        );

        setApiProdutos(lista.slice(0, 5));
      } catch (error) {
        if (!ativo || error.name === 'AbortError') {
          return;
        }

        console.error(
          '[Mercadez] Erro ao carregar produtos:',
          error
        );

        setApiProdutos([]);

        setErro(
          error.message ||
          'Não foi possível carregar os produtos.'
        );
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    async function carregarResumo() {
      setResumoCarregando(true);
      setResumo(null);

      try {
        const ofertas = await ofertasApi.listar({
          limite: 50,
        });

        if (!ativo) return;

        const precosValidos = ofertas.filter(
          (item) =>
            Number.isFinite(item.preco) &&
            item.preco > 0
        );

        const economiasValidas = ofertas.filter(
          (item) =>
            Number.isFinite(item.economia) &&
            item.economia >= 0
        );

        const maisBarato = precosValidos.length
          ? precosValidos.reduce((a, b) =>
              b.preco < a.preco ? b : a
            )
          : null;

        const maiorEconomia = economiasValidas.length
          ? economiasValidas.reduce((a, b) =>
              b.economia > a.economia ? b : a
            )
          : null;

        if (maisBarato || maiorEconomia) {
          setResumo({
            maisBarato,
            maiorEconomia,
          });
        }
      } catch (error) {
        if (!ativo) return;

        console.error(
          '[Mercadez] Erro ao carregar ofertas:',
          error
        );

        setResumo(null);
      } finally {
        if (ativo) {
          setResumoCarregando(false);
        }
      }
    }

    carregarProdutos();
    carregarResumo();

    return () => {
      ativo = false;
      controller.abort();
    };
  }, [tentativa]);

  return (
    <>
      <Hero />
      <Atalhos />

      <Container className="px-4 pb-10 sm:px-6">

        <SectionHeading>
          Produtos em destaque
        </SectionHeading>

        {carregando ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

            {Array.from({ length: 5 }).map((_, i) => (
              <ProdutoSkeleton key={i} />
            ))}

          </div>
        ) : erro ? (
          <Card pad="lg">

            <div className="flex flex-col items-center gap-4 text-center">

              <h3 className="text-lg font-bold">
                Não foi possível carregar os produtos
              </h3>

              <p className="text-sm text-muted">
                {erro}
              </p>

              <Button
                variant="outline"
                onClick={() =>
                  setTentativa((valor) => valor + 1)
                }
              >
                Tentar novamente
              </Button>

            </div>

          </Card>
        ) : apiProdutos.length === 0 ? (
          <Card pad="lg">
            <p className="text-center text-muted">
              Nenhum produto encontrado.
            </p>
          </Card>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

            {apiProdutos.map((produto, i) => (
              <li
                key={produto.id ?? i}
                className="flex"
              >
                <ProdutoTile produto={produto} />
              </li>
            ))}

          </ul>
        )}

      </Container>

      <Container className="grid gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-2">

        <Card as="section" pad="lg">

          <SectionHeading>
            Resumo de preços de hoje
          </SectionHeading>

          <div className="flex flex-wrap gap-4">

            {resumoCarregando ? (
              <>
                <DestaqueSkeleton />
                <DestaqueSkeleton />
              </>
            ) : resumo ? (
              <>
                {resumo.maisBarato && (
                  <Destaque
                    label="Menor preço"
                    valor={brl(
                      resumo.maisBarato.preco
                    )}
                    detalhe={
                      resumo.maisBarato.produto
                    }
                  />
                )}

                {resumo.maiorEconomia && (
                  <Destaque
                    label="Maior economia"
                    valor={brl(
                      resumo.maiorEconomia.economia
                    )}
                    detalhe={
                      resumo.maiorEconomia.produto
                    }
                  />
                )}
              </>
            ) : (
              <p className="text-sm text-muted">
                Não foi possível carregar o resumo.
              </p>
            )}

          </div>

        </Card>

        <Card as="section" pad="lg">

          <SectionHeading>
            Categorias
          </SectionHeading>

          <ul className="grid grid-cols-2 gap-2.5">

            {CATEGORIAS.map((c) => (
              <li
                key={c}
                className="flex items-center justify-between gap-2 rounded-pill border border-line bg-surface py-1.5 pl-4 pr-2 font-bold text-body"
              >

                <span className="truncate text-sm">
                  {c}
                </span>

                <Badge tone="neutral">
                  Em breve
                </Badge>

              </li>
            ))}

          </ul>

        </Card>

      </Container>
    </>
  );
}
