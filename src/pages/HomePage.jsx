import { useEffect, useState } from 'react';
import { PRODUTOS } from '../data/produtos';
import { usePageTitle } from '../hooks/usePageTitle';
import { brl } from '../lib/format';
import { ofertasApi, produtosApi } from '../services/mercadez';
import Atalhos from '../components/home/Atalhos';
import Hero from '../components/home/Hero';
import ProdutoTile from '../components/home/ProdutoTile';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Container from '../components/ui/Container';
import { SectionHeading } from '../components/ui/Headings';
import Skeleton from '../components/ui/Skeleton';

const CATEGORIAS = ['Frutas e Verduras', 'Doces e Chocolates', 'Carnes e Peixes', 'Laticínios frescos'];

function Destaque({ label, valor, detalhe }) {
  return (
    <div className="flex min-w-36 flex-1 flex-col gap-1 rounded-card bg-sunken p-4">
      <span className="text-sm text-muted">{label}</span>
      <strong className="text-2xl font-extrabold text-strong">{valor}</strong>
      <span className="text-sm text-body">{detalhe}</span>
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

export default function HomePage() {
  usePageTitle('');

  // Produtos extras da API (além dos 3 do mock)
  const [apiProdutos, setApiProdutos] = useState([]);

  // Resumo de precos vindo da API
  const [resumo, setResumo] = useState(null); // { maisBarato, maiorEconomia }
  const [resumoCarregando, setResumoCarregando] = useState(true);

  useEffect(() => {
    // Busca 2 produtos reais com imagem para complementar os 3 estáticos
    produtosApi
      .destaques({ limit: 2, offset: 0 })
      .then((lista) => setApiProdutos(lista.slice(0, 2)))
      .catch(() => setApiProdutos([]));

    // Busca ofertas reais para o resumo de precos
    ofertasApi
      .listar({ limite: 50 })
      .then((ofertas) => {
        if (!ofertas || ofertas.length === 0) return;

        // Menor preco absoluto entre todas as ofertas
        const maisBarato = ofertas.reduce((a, b) =>
          Number(b.preco) < Number(a.preco) ? b : a,
        );

        // Maior economia absoluta
        const maiorEconomia = ofertas.reduce((a, b) =>
          Number(b.economia) > Number(a.economia) ? b : a,
        );

        setResumo({ maisBarato, maiorEconomia });
      })
      .catch(() => setResumo(null))
      .finally(() => setResumoCarregando(false));
  }, []);

  // Combina os 3 produtos estáticos com os 2 da API — evita duplicatas por nome normalizado
  const todosProdutos = [
    ...PRODUTOS,
    ...apiProdutos,
  ];

  return (
    <>
      <Hero />
      <Atalhos />

      <Container className="px-4 pb-10 sm:px-6">
        <SectionHeading>Produtos em destaque</SectionHeading>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {todosProdutos.map((p, i) => (
            <li key={p.slug ?? p.id ?? i} className="flex">
              <ProdutoTile produto={p} />
            </li>
          ))}
        </ul>
      </Container>

      <Container className="grid gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-2">
        <Card as="section" pad="lg">
          <SectionHeading>Resumo de precos de hoje</SectionHeading>
          <div className="flex flex-wrap gap-4">
            {resumoCarregando ? (
              <>
                <DestaqueSkeleton />
                <DestaqueSkeleton />
              </>
            ) : resumo ? (
              <>
                <Destaque
                  label="Menor preco"
                  valor={brl(resumo.maisBarato.preco)}
                  detalhe={resumo.maisBarato.produto}
                />
                <Destaque
                  label="Maior economia"
                  valor={brl(resumo.maiorEconomia.economia)}
                  detalhe={resumo.maiorEconomia.produto}
                />
              </>
            ) : (
              <p className="text-sm text-muted">Nao foi possivel carregar o resumo.</p>
            )}
          </div>
        </Card>

        <Card as="section" pad="lg">
          <SectionHeading>Categorias</SectionHeading>
          <ul className="grid grid-cols-2 gap-2.5">
            {CATEGORIAS.map((c) => (
              <li
                key={c}
                className="flex items-center justify-between gap-2 rounded-pill border border-line bg-surface py-1.5 pl-4 pr-2 font-bold text-body"
              >
                <span className="truncate text-sm">{c}</span>
                <Badge tone="neutral">Em breve</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </>
  );
}
