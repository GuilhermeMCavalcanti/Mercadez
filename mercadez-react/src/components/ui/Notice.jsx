import { cn } from '../../lib/cn';

/**
 * NOTICE — mensagens e avisos.
 *   success | error | warning | info → faixa colorida (feedback)
 *   legal  → nota discreta com barra lateral
 */
const tones = {
  success: 'rounded-control bg-success-soft px-4 py-3 text-sm font-semibold text-success-ink',
  error: 'rounded-control bg-danger-soft px-4 py-3 text-sm font-semibold text-danger-ink',
  warning: 'rounded-control bg-warning-soft px-4 py-3 text-sm font-semibold text-warning-ink',
  info: 'rounded-control bg-info-soft px-4 py-3 text-sm font-semibold text-info-ink',
  legal: 'rounded-r-md border-l-4 border-line-strong bg-sunken px-3.5 py-2.5 text-xs text-muted',
};

export default function Notice({ tone = 'legal', className, ...props }) {
  const role = tone === 'error' ? 'alert' : tone === 'success' ? 'status' : undefined;
  return <p role={role} className={cn(tones[tone], className)} {...props} />;
}
