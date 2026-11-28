import { cn } from '../../lib/cn';

const clip =
  '[clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]';

/** Estrelas de avaliação. Aceita decimais: arredonda para meia estrela. */
export default function Stars({ value = 0, size = 18, className }) {
  const nota = Math.round(value * 2) / 2;
  return (
    <div role="img" aria-label={`${value} de 5 estrelas`} className={cn('flex gap-0.5', className)}>
      {Array.from({ length: 5 }, (_, i) => {
        const d = nota - i;
        const fill =
          d >= 1 ? 'bg-brand-400' : d >= 0.5 ? 'bg-[linear-gradient(90deg,var(--color-brand-400)_50%,var(--color-line)_50%)]' : 'bg-line';
        return <span key={i} style={{ width: size, height: size }} className={cn(clip, fill)} />;
      })}
    </div>
  );
}
