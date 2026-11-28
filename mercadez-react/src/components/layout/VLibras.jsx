import { useEffect } from 'react';

const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js';
const APP = 'https://vlibras.gov.br/app';

/** Widget de acessibilidade VLibras (carrega o script uma única vez). */
export default function VLibras() {
  useEffect(() => {
    if (window.__vlibrasLoaded) return;
    window.__vlibrasLoaded = true;
    const script = document.createElement('script');
    script.src = SRC;
    script.async = true;
    script.onload = () => window.VLibras && new window.VLibras.Widget(APP);
    document.body.appendChild(script);
  }, []);

  return (
    <div vw="true" className="enabled">
      <div vw-access-button="true" className="active" />
      <div vw-plugin-wrapper="true">
        <div className="vw-plugin-top-wrapper" />
      </div>
    </div>
  );
}
