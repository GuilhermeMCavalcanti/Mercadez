import { PRODUTOS, resumoPrecos } from '../data/produtos';
import { usePageTitle } from '../hooks/usePageTitle';
import { brl } from '../lib/format';
import Atalhos from '../components/home/Atalhos';
import Hero from '../components/home/Hero';
import ProdutoTile from '../components/home/ProdutoTile';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Container from '../components/ui/Container';
import { SectionHeading } from '../components/ui/Headings';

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

export default function HomePage() {
  usePageTitle('');
  const resumos = PRODUTOS.map((p) => ({ p, r: resumoPrecos(p) }));
  const maisBarato = resumos.reduce((a, b) => (b.r.melhor.preco < a.r.melhor.preco ? b : a));
  const maiorEconomia = resumos.reduce((a, b) => (b.r.economia > a.r.economia ? b : a));

  return (
    <>
      <Hero />
      <Atalhos />

      <Container className="px-4 pb-10 sm:px-6">
        <SectionHeading>Produtos em destaque</SectionHeading>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUTOS.map((p) => (
            <li key={p.slug} className="flex">
              <ProdutoTile produto={p} />
            </li>
          ))}
        </ul>
      </Container>

      <Container className="grid gap-6 px-4 pb-14 sm:px-6 lg:grid-cols-2">
        <Card as="section" pad="lg">
          <SectionHeading>Resumo de preços de hoje</SectionHeading>
          <div className="flex flex-wrap gap-4">
            <Destaque label="Menor preço" valor={brl(maisBarato.r.melhor.preco)} detalhe={maisBarato.p.nomeCurto} />
            <Destaque label="Maior economia" valor={brl(maiorEconomia.r.economia)} detalhe={maiorEconomia.p.nomeCurto} />
          </div>
        </Card>
        <Card as="section" pad="lg">
          <SectionHeading>Categorias</SectionHeading>
          <ul className="flex flex-wrap gap-2.5">
            {CATEGORIAS.map((c) => (
              <li key={c} className="flex items-center gap-2 rounded-pill border border-line bg-surface py-1.5 pl-4 pr-2 font-bold text-body">
                {c} <Badge tone="neutral">Em breve</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </>
  );
}
