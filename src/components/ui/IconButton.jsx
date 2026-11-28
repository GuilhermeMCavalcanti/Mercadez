import { forwardRef } from 'react';
import { cn } from '../../lib/cn';

/** Botão só com ícone. `label` é obrigatório (nome acessível). */
const sizes = { sm: 'h-9 w-9', md: 'h-11 w-11', lg: 'h-12 w-12' };
const variants = {
  ghost: 'bg-transparent text-strong hover:bg-black/10 active:bg-black/15',
  outline: 'border-[1.5px] border-line-strong bg-surface text-strong hover:bg-brand-50',
};

const IconButton = forwardRef(function IconButton(
  { label, size = 'md', variant = 'ghost', className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-control transition-colors duration-150 active:translate-y-px',
        sizes[size], variants[variant], className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default IconButton;
