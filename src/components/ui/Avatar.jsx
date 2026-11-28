import { cn } from '../../lib/cn';

const sizes = { sm: 'h-10 w-10 text-base', lg: 'h-20 w-20 text-3xl' };
// Paleta de tokens: a cor é derivada da inicial (estável entre renderizações)
const palette = ['bg-brand-700', 'bg-success', 'bg-info', 'bg-danger-ink', 'bg-body'];

/** Círculo com inicial. `gradient` = avatar do próprio usuário (perfil). */
export default function Avatar({ letter = '?', gradient = false, size = 'sm', className }) {
  const bg = gradient ? 'bg-linear-to-br from-brand-300 to-brand-500 text-strong' : `${palette[letter.toUpperCase().charCodeAt(0) % palette.length]} text-white`;
  return (
    <div aria-hidden="true" className={cn('flex shrink-0 items-center justify-center rounded-full font-extrabold', sizes[size], bg, className)}>
      {letter}
    </div>
  );
}
