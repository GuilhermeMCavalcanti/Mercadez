import { useEffect } from 'react';

export function usePageTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} - Mercadez` : 'Mercadez';
  }, [titulo]);
}
