import { cn } from '../../lib/cn';

/** Título de página (h1) + subtítulo + ações opcionais (children). */
export function PageHeading({ title, subtitle, align = 'left', className, children }) {
  return (
    <div className={cn('mb-8 flex flex-wrap items-end justify-between gap-4', align === 'center' && 'flex-col items-center text-center', className)}>
      <div>
        <h1 className="text-2xl font-extrabold sm:text-title">{title}</h1>
        {subtitle && <p className="mt-1 text-base text-muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

/** Título de seção (h2). `rule` desenha uma linha após o texto. */
export function SectionHeading({ as: Tag = 'h2', rule = false, className, children }) {
  return (
    <Tag className={cn('mb-5 text-xl font-extrabold', rule && 'flex items-center gap-3 after:h-px after:flex-1 after:bg-line after:content-[\'\']', className)}>
      {children}
    </Tag>
  );
}
