import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/routes';
import { cn } from '../../lib/cn';
import Icon from '../ui/Icon';

/**
 * Busca global. Aparências: "header" (compacta) · "hero" (grande, na home).
 * Ambas levam a /ofertas?q=… . Label acessível sempre presente (visualmente oculto).
 */
export default function SearchBar({ variant = 'header', className }) {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const id = useId();

  const submit = (e) => {
    e.preventDefault();
    navigate(`${ROUTES.ofertas}?q=${encodeURIComponent(q.trim())}`);
  };

  const big = variant === 'hero';

  return (
    <form onSubmit={submit} role="search" className={cn('relative w-full', className)}>
      <label htmlFor={id} className="sr-only">Buscar produtos</label>
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={big ? 'O que você está buscando?' : 'Buscar produtos'}
        className={cn(
          'w-full rounded-pill border-[1.5px] border-transparent bg-surface text-strong shadow-soft transition-shadow',
          'placeholder:text-faint focus:border-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-700/20',
          big ? 'h-14 pl-6 pr-16 text-lg shadow-card' : 'h-11 pl-4 pr-12 text-base',
        )}
      />
      <button
        type="submit"
        aria-label="Buscar"
        className={cn(
          'absolute top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-strong text-white transition-colors hover:bg-body',
          big ? 'right-2 h-10 w-10' : 'right-1.5 h-8 w-8',
        )}
      >
        <Icon name="search" size={big ? 20 : 16} />
      </button>
    </form>
  );
}
