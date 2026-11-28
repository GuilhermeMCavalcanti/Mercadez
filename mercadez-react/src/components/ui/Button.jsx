import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import Spinner from './Spinner';

/**
 * BOTÃO — única forma de criar botões/links-botão no projeto.
 * Catálogo FECHADO:
 *   variant: primary | secondary | outline | ghost | danger
 *   size:    sm (36px) | md (44px) | lg (48px)
 * Estados: hover · active · focus-visible (global) · disabled · isLoading
 *   <Button>…</Button>           → <button>
 *   <Button to="/x">…</Button>   → <Link>      <Button href="#">…</Button> → <a>
 */
export const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'ghost', 'danger'];
export const BUTTON_SIZES = ['sm', 'md', 'lg'];

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-control font-bold ' +
  'no-underline transition-[background-color,border-color,color,box-shadow,transform] duration-150 ' +
  'active:translate-y-px cursor-pointer';

const variants = {
  primary: 'bg-brand-400 text-strong shadow-soft hover:bg-brand-500 active:bg-brand-600',
  secondary: 'bg-strong text-white hover:bg-body active:bg-black',
  outline: 'border-[1.5px] border-line-strong bg-surface text-strong hover:border-brand-600 hover:bg-brand-50',
  ghost: 'bg-transparent text-strong hover:bg-black/5 active:bg-black/10',
  danger: 'bg-danger text-white hover:bg-danger-ink active:bg-danger-ink',
};

const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-base',
  lg: 'h-12 px-6 text-base',
};

const disabledCls = 'pointer-events-none cursor-not-allowed opacity-55 shadow-none';

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', block = false, isLoading = false, disabled = false,
    leftIcon, rightIcon, to, href, className, type = 'button', children, ...props },
  ref,
) {
  const inactive = disabled || isLoading;
  const classes = cn(base, variants[variant] ?? variants.primary, sizes[size] ?? sizes.md, block && 'w-full', inactive && disabledCls, className);

  const content = (
    <>
      {isLoading ? <Spinner /> : leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </>
  );

  if (to || href) {
    const common = { ref, className: classes, 'aria-disabled': inactive || undefined, tabIndex: inactive ? -1 : undefined, ...props };
    return to ? <Link to={to} {...common}>{content}</Link> : <a href={href} {...common}>{content}</a>;
  }
  return (
    <button ref={ref} type={type} disabled={inactive} aria-busy={isLoading || undefined} className={classes} {...props}>
      {content}
    </button>
  );
});

export default Button;
