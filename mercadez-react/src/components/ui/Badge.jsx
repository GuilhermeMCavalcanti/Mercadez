import { cn } from '../../lib/cn';

/**
 * BADGE — rótulos de status. tone × variant × size (catálogo fechado).
 *   tone:    neutral | brand | success | danger | warning | info
 *   variant: soft (padrão) | solid
 *   size:    sm | md
 */
const soft = {
  neutral: 'bg-sunken text-body',
  brand: 'bg-brand-100 text-brand-800',
  success: 'bg-success-soft text-success-ink',
  danger: 'bg-danger-soft text-danger-ink',
  warning: 'bg-warning-soft text-warning-ink',
  info: 'bg-info-soft text-info-ink',
};
const solid = {
  neutral: 'bg-body text-white',
  brand: 'bg-brand-400 text-strong',
  success: 'bg-success text-white',
  danger: 'bg-danger text-white',
  warning: 'bg-warning text-white',
  info: 'bg-info text-white',
};
const sizes = { sm: 'px-2.5 py-0.5 text-xs', md: 'px-3 py-1 text-sm' };

export default function Badge({ tone = 'neutral', variant = 'soft', size = 'sm', className, ...props }) {
  return (
    <span
      className={cn('inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-pill font-bold', (variant === 'solid' ? solid : soft)[tone], sizes[size], className)}
      {...props}
    />
  );
}

/** TAG — chip (opcionalmente removível). */
export function Tag({ onRemove, children, className, ...props }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface py-1 pl-3 pr-2 text-sm font-semibold text-body', !onRemove && 'pr-3', className)} {...props}>
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={`Remover ${typeof children === 'string' ? children : 'tag'}`} className="rounded-full p-0.5 text-muted hover:bg-sunken hover:text-strong">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      )}
    </span>
  );
}
