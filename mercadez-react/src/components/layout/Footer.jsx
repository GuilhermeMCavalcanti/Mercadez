import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '../../config/navigation';
import { ROUTES } from '../../config/routes';
import Button from '../ui/Button';
import Logo from './Logo';

/** Rodapé global (superfície inversa). O anel de foco é clareado para ter contraste no fundo escuro. */
export default function Footer() {
  return (
    <footer className="bg-inverse text-on-inverse [--focus-ring:var(--color-brand-200)]">
      <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo tone="onDark" />
          <p className="mt-3 text-sm leading-relaxed text-on-inverse-muted">
            Compare preços, encontre ofertas perto de você e fortaleça o comércio local.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-3 text-sm font-extrabold text-brand-300">{col.title}</h2>
            <ul className="flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="rounded text-sm text-on-inverse-muted transition-colors hover:text-white hover:underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-3 text-sm font-extrabold text-brand-300">Fale com a gente</h2>
          <Button to={ROUTES.faleConosco} size="sm">Enviar mensagem</Button>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
              <img src="/images/icons/WhatsApp.svg.png" alt="" className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
              <img src="/images/icons/Instagram_icon.png.webp" alt="" className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-page px-4 py-5 text-xs text-on-inverse-muted sm:px-6">
          Mercados e produtos exibidos são fictícios, apenas para demonstração. Projeto acadêmico — FATEC Ferraz de Vasconcelos.
        </p>
      </div>
    </footer>
  );
}
