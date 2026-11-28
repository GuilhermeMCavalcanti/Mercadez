import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

/** items: [{ label, to? }] — o último é a página atual. */
export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Você está em" className="border-b border-line bg-surface">
      <ol className="mx-auto flex max-w-page flex-wrap items-center gap-1.5 px-4 py-3 text-sm text-muted sm:px-6">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-bold text-strong">{item.label}</span>
              ) : item.to ? (
                <Link to={item.to} className="rounded underline-offset-4 hover:text-brand-700 hover:underline">{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
              {!last && <Icon name="chevronRight" size={14} className="text-faint" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
