import { forwardRef } from 'react';
import { cn } from '../../lib/cn';

/**
 * INPUT / TEXTAREA — controles de formulário. Sempre use dentro de <Field>
 * (ou via <TextField>) para ter label, dica e erro acessíveis.
 * Estados: hover · focus · invalid · disabled · readOnly
 */
const control =
  'w-full rounded-control border-[1.5px] bg-surface px-3.5 text-base text-strong ' +
  'placeholder:text-faint transition-[border-color,box-shadow] duration-150 ' +
  'hover:border-line-strong focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-400/30 ' +
  'disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted read-only:bg-sunken';

export const Input = forwardRef(function Input({ invalid = false, className, type = 'text', ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(control, 'h-11', invalid ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-line', className)}
      {...props}
    />
  );
});

export const Textarea = forwardRef(function Textarea({ invalid = false, className, rows = 4, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(control, 'py-2.5 leading-relaxed', invalid ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-line', className)}
      {...props}
    />
  );
});

export default Input;
