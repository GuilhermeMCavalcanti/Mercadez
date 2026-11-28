import { NavLink } from 'react-router-dom';
import { NAV_MAIN } from '../../config/navigation';
import { cn } from '../../lib/cn';

/**
 * Menu principal — UMA fonte, duas apresentações:
 *   variant="bar"    → horizontal, no header (desktop)
 *   variant="drawer" → vertical, dentro do MobileDrawer
 * O link da página atual recebe aria-current="page" e destaque visual.
 */
const link = {
  bar: (active) =>
    cn(
      'rounded-pill px-3.5 py-2 text-sm font-bold transition-colors',
      active ? 'bg-surface text-strong shadow-soft' : 'text-strong hover:bg-black/8',
    ),
  drawer: (active) =>
    cn(
      'flex min-h-12 items-center rounded-control px-4 text-lg font-bold transition-colors',
      active ? 'bg-brand-100 text-brand-800' : 'text-strong hover:bg-sunken',
    ),
};

export default function NavMenu({ variant = 'bar', onNavigate, className }) {
  return (
    <nav aria-label="Principal" className={className}>
      <ul className={cn(variant === 'bar' ? 'flex items-center gap-1' : 'flex flex-col gap-1')}>
        {NAV_MAIN.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} onClick={onNavigate} className={({ isActive }) => link[variant](isActive)}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
