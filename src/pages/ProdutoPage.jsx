import { Navigate, useParams } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { getProduto } from '../data/produtos';
import { usePageTitle } from '../hooks/usePageTitle';
import Breadcrumb from '../components/layout/Breadcrumb';
import Avaliacoes from '../components/produto/Avaliacoes';
import ComparacaoPrecos from '../components/produto/ComparacaoPrecos';
import Descricao from '../components/produto/Descricao';
import FichaTecnica from '../components/produto/FichaTecnica';
import HistoricoPrecos from '../components/produto/HistoricoPrecos';
import ProdutoHero from '../components/produto/ProdutoHero';
import { AlertaPreco, CompartilharWidget, Estatisticas, InfoNutricional, MercadosProximos } from '../components/produto/ProdutoAside';
import Relacionados from '../components/produto/Relacionados';

/** Uma única página para todos os produtos: /produto/:slug */
export default function ProdutoPage() {
  const { slug } = useParams();
  const produto = getProduto(slug);
  usePageTitle(produto ? `${produto.nomeCurto} — Comparação de preços` : '');

  if (!produto) return <Navigate to={ROUTES.ofertas} replace />;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Início', to: ROUTES.home },
          { label: produto.breadcrumb[0], to: ROUTES.categorias },
          { label: produto.breadcrumb[1] },
          { label: produto.nomeCurto },
        ]}
      />
      <div className="mx-auto max-w-page px-4 py-8 sm:px-6 sm:pb-14">
        <ProdutoHero produto={produto} />
        <div className="grid grid-cols-[1fr_21rem] gap-7 max-[960px]:grid-cols-1">
          <div className="flex min-w-0 flex-col gap-7">
            <ComparacaoPrecos produto={produto} />
            <HistoricoPrecos historico={produto.historico} />
            <FichaTecnica ficha={produto.ficha} />
            <Descricao paragrafos={produto.descricao} />
            <Avaliacoes avaliacao={produto.avaliacao} avaliacoes={produto.avaliacoes} />
            <Relacionados itens={produto.relacionados} imagem={produto.imagem} />
          </div>
          <aside aria-label="Informações complementares" className="flex flex-col gap-6">
            <Estatisticas produto={produto} />
            <AlertaPreco nome={produto.nomeCurto} />
            <MercadosProximos produto={produto} />
            {produto.nutricional && <InfoNutricional nutricional={produto.nutricional} />}
            <CompartilharWidget titulo={`${produto.nomeCurto} — Mercadez`} />
          </aside>
        </div>
      </div>
    </>
  );
}
