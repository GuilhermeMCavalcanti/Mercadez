import { cn } from '../../lib/cn';
import Button from './Button';
import Icon from './Icon';

/**
 * ESTADOS DE TELA — padrão único para vazio e erro.
 *   <EmptyState icon="cart" title="…" action={<Button/>}>descrição</EmptyState>
 *   <ErrorState onRetry={fn}>mensagem</ErrorState>
 */
export default function EmptyState({ icon = 'info', title, headingAs: Heading = 'h2', children, action, tone = 'neutral', className }) {
  return (
    <div className={cn('flex flex-col items-center gap-3 px-4 py-10 text-center', className)}>
      <span
        className={cn(
          'flex h-14 w-14 items-center justify-center rounded-full',
          tone === 'danger' ? 'bg-danger-soft text-danger-ink' : 'bg-brand-100 text-brand-800',
        )}
      >
        <Icon name={icon} size={26} />
      </span>
      {title && <Heading className="text-lg font-extrabold">{title}</Heading>}
      {children && <p className="max-w-sm text-base text-muted">{children}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Não foi possível carregar', children, onRetry, className }) {
  return (
    <EmptyState
      tone="danger"
      icon="alert"
      title={title}
      className={className}
      action={onRetry && <Button variant="outline" leftIcon={<Icon name="refresh" size={18} />} onClick={onRetry}>Tentar novamente</Button>}
    >
      {children ?? 'Verifique sua conexão e tente de novo.'}
    </EmptyState>
  );
}
