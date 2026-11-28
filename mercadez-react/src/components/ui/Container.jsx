import { cn } from '../../lib/cn';

const widths = {
  sm: 'max-w-xl',
  md: 'max-w-2xl',
  prose: 'max-w-3xl',
  lg: 'max-w-4xl',
  xl: 'max-w-5xl',
  full: 'max-w-page',
};

/** Largura máxima centralizada. */
export default function Container({ width = 'full', className, ...props }) {
  return <div className={cn('mx-auto w-full', widths[width], className)} {...props} />;
}

/** Wrapper padrão de página: largura + respiro vertical/horizontal consistentes. */
export function Page({ width = 'lg', className, children }) {
  return (
    <Container width={width} className={cn('px-4 py-10 sm:px-6 sm:py-12', className)}>
      {children}
    </Container>
  );
}
