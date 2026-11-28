import { cn } from '../../lib/cn';

/** PANEL — seção de conteúdo com título e filete amarelo (páginas de produto). `flush` remove o padding do corpo. */
export default function Panel({ title, flush = false, children, className, ...props }) {
  return (
    <section className={cn('overflow-hidden rounded-card bg-surface shadow-card', className)} {...props}>
      <div className="border-b-2 border-brand-400 px-6 pt-5">
        <h2 className="mb-3 flex items-center gap-2.5 text-lg font-extrabold before:h-5 before:w-1 before:rounded-sm before:bg-brand-400 before:content-['']">
          {title}
        </h2>
      </div>
      <div className={flush ? '' : 'p-6'}>{children}</div>
    </section>
  );
}
