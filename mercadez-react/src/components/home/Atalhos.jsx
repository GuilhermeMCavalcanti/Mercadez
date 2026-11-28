import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

const ATALHOS = [
  { img: '/images/icons/mercado.png', label: 'Ofertas', to: ROUTES.ofertas },
  { img: '/images/icons/produtos.png', label: 'Produtos', to: ROUTES.ofertas },
  { img: '/images/icons/avaliacoes.png', label: 'Avaliações de mercados' },
  { img: '/images/icons/localizacoes.png', label: 'Localizações de mercados' },
];

export default function Atalhos() {
  return (
    <ul className="mx-auto grid max-w-page grid-cols-2 gap-4 px-4 py-10 sm:px-6 md:grid-cols-4 md:gap-6">
      {ATALHOS.map(({ img, label, to }) => (
        <li key={label} className="flex">
          <Card
            as={to ? Link : 'div'}
            to={to}
            lift={!!to}
            tone={to ? 'default' : 'outlined'}
            pad="none"
            className="flex w-full flex-col items-center gap-3 px-4 py-6 text-center"
          >
            <img src={img} alt="" className={`h-12 w-12 object-contain ${to ? '' : 'opacity-60'}`} />
            <span className="text-sm font-bold text-strong">{label}</span>
            {!to && <Badge tone="neutral">Em breve</Badge>}
          </Card>
        </li>
      ))}
    </ul>
  );
}
