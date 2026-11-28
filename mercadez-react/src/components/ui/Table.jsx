import { cn } from '../../lib/cn';

/** TABLE — primitivas de tabela com rolagem horizontal embutida. */
export function Table({ children, className, ...props }) {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full border-collapse', className)} {...props}>{children}</table>
    </div>
  );
}

export const THead = ({ children }) => (
  <thead>
    <tr className="bg-sunken">{children}</tr>
  </thead>
);

export const Th = ({ className, ...props }) => (
  <th scope="col" className={cn('px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted', className)} {...props} />
);

export const Tr = ({ highlight = false, className, ...props }) => (
  <tr
    className={cn('border-b border-line last:border-b-0', highlight ? 'bg-success-soft' : 'hover:bg-canvas', className)}
    {...props}
  />
);

export const Td = ({ className, ...props }) => (
  <td className={cn('px-4 py-3.5 align-middle text-sm text-body', className)} {...props} />
);
