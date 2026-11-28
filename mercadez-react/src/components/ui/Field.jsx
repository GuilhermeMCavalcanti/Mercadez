import { cn } from '../../lib/cn';

/**
 * FIELD — label + (controle) + dica + erro. O controle é passado como children;
 * quem monta deve ligar `aria-describedby` com fieldDescribedBy(id, {hint, error}).
 */
export const fieldDescribedBy = (id, { hint, error } = {}) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;

export default function Field({ id, label, hint, error, required = false, className, children }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-bold text-strong">
          {label}
          {required && <span aria-hidden="true" className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-semibold text-danger-ink">
          {error}
        </p>
      )}
    </div>
  );
}
