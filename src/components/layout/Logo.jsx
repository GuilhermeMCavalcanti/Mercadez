import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { cn } from '../../lib/cn';

/** Marca: mascote + nome. `tone="onDark"` para fundos escuros. */
export default function Logo({ tone = 'default', className, onClick }) {
  return (
    <Link
      to={ROUTES.home}
      onClick={onClick}
      aria-label="Mercadez — página inicial"
      className={cn('inline-flex items-center gap-2.5 rounded-control', className)}
    >
      <img src="/images/icons/precinho_menor.png" alt="" width="40" height="40" className="h-10 w-10 object-contain" />
      <span className={cn('font-display text-xl font-extrabold tracking-tight', tone === 'onDark' ? 'text-white' : 'text-strong')}>
        Mercadez
      </span>
    </Link>
  );
}
