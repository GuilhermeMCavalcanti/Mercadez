import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { resumoPrecos } from '../../data/produtos';
import { brl } from '../../lib/format';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

/** Cartão de produto em destaque: imagem, nome e melhor preço. */
export default function ProdutoTile({ produto }) {
  const { melhor } = resumoPrecos(produto);
  return (
    <Card as={Link} to={ROUTES.produto(produto.slug)} lift pad="none" className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-center bg-sunken p-6">
        <img src={produto.imagem} alt="" className="h-40 w-full max-w-40 object-contain" />
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="text-lg font-extrabold">{produto.nomeCurto}</h3>
        <p className="flex items-center gap-2 text-sm text-muted">
          a partir de <strong className="text-xl font-extrabold text-success">{brl(melhor.preco)}</strong>
        </p>
        {produto.promocao && <Badge tone="danger" variant="solid">Promoção</Badge>}
      </div>
    </Card>
  );
}
