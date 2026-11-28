import { MERCADOS, resumoPrecos } from '../../data/produtos';
import { ROUTES } from '../../config/routes';
import { brl } from '../../lib/format';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Icon from '../ui/Icon';

/** Linha de produto na página "Ofertas": imagem, melhor preço e os concorrentes mais próximos. */
export default function OfertaCard({ produto }) {
  const { melhor, ordenadas } = resumoPrecos(produto);
  const outros = ordenadas.slice(1, 3);

  return (
    <Card as="article" pad="none" className="flex overflow-hidden max-sm:flex-col">
      <div className="flex min-w-44 flex-col items-center justify-center gap-3 bg-sunken px-5 py-6">
        <img src={produto.imagem} alt="" className="h-28 w-28 object-contain" />
        <h2 className="text-center text-base font-extrabold">{produto.nome}</h2>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-control border border-brand-200 bg-brand-100 px-4 py-3 text-strong">
          <span>Melhor preço: {MERCADOS[melhor.mercado].nome} —</span>
          <strong className="text-lg font-extrabold">{brl(melhor.preco)}</strong>
          {produto.promocao && <Badge tone="danger" variant="solid" className="sm:ml-auto">Promoção</Badge>}
        </div>
        <ul className="flex flex-col gap-1 text-body">
          {outros.map((o) => (
            <li key={o.mercado}>{MERCADOS[o.mercado].nome} — <strong>{brl(o.preco)}</strong></li>
          ))}
        </ul>
        <Button to={ROUTES.produto(produto.slug)} variant="outline" size="sm" className="self-start" rightIcon={<Icon name="arrowRight" size={16} />}>
          Ver todos os preços
        </Button>
      </div>
    </Card>
  );
}
