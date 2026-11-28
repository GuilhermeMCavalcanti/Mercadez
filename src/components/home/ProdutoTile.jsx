import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { brl } from '../../lib/format';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import Icon from '../ui/Icon';

/**
 * Cartao de produto em destaque.
 * Aceita tanto um produto do mock (com `imagem`, `nomeCurto`, `promocao`, `slug`, `ofertas`)
 * quanto um produto da API (com `imagemUrl`, `nomeProduto`, `preco`, `id`).
 */
export default function ProdutoTile({ produto }) {
  // Suporte a mock (slug + ofertas) e API (id + preco)
  const isMock = Boolean(produto.slug);
  const imagem = isMock ? produto.imagem : produto.imagemUrl;
  const nome = isMock ? produto.nomeCurto : produto.nomeProduto;
  const preco = isMock
    ? Math.min(...produto.ofertas.map((o) => o.preco))
    : Number(produto.preco);
  const href = isMock ? ROUTES.produto(produto.slug) : ROUTES.ofertas;

  return (
    <Card as={Link} to={href} lift pad="none" className="flex h-full flex-col overflow-hidden">
      {/* Area da imagem com altura fixa para alinhar todos os cards */}
      <div className="flex h-44 items-center justify-center bg-sunken p-6">
        {imagem ? (
          <img src={imagem} alt="" className="h-full w-full object-contain" />
        ) : (
          <span className="text-faint"><Icon name="tag" size={40} /></span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-extrabold leading-snug">{nome}</h3>
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
          a partir de <strong className="text-xl font-extrabold text-success">{brl(preco)}</strong>
        </p>
        {isMock && produto.promocao && <Badge tone="danger" variant="solid">Promocao</Badge>}
      </div>
    </Card>
  );
}
