import { useState } from 'react';

/** Compartilhar via Web Share API, com fallback para copiar o link. */
export function useShare(title) {
  const [copiado, setCopiado] = useState(false);

  const copiarLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const compartilhar = async () => {
    if (navigator.share) return navigator.share({ title, url: window.location.href });
    return copiarLink();
  };

  const whatsapp = () =>
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`, '_blank', 'noopener');

  return { compartilhar, copiarLink, whatsapp, copiado };
}
