import { cn } from '../../lib/cn';

/** Placeholder de carregamento (estado "loading"). */
export default function Skeleton({ className }) {
  return <div aria-hidden="true" className={cn('animate-pulse rounded-control bg-sunken', className)} />;
}
