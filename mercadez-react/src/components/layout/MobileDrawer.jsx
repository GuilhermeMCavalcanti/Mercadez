import { useEffect, useRef } from 'react';
import { NAV_ACCOUNT, NAV_CTA } from '../../config/navigation';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import Logo from './Logo';
import NavMenu from './NavMenu';
import SearchBar from './SearchBar';

/**
 * Drawer mobile/tablet. Acessível: role=dialog, Esc fecha, trava a rolagem do
 * body, leva o foco para dentro ao abrir e devolve ao gatilho ao fechar.
 */
export default function MobileDrawer({ open, onClose }) {
  const { usuario } = useAuth();
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  const account = usuario ? NAV_ACCOUNT.user : NAV_ACCOUNT.guest;

  return (
    <div className={cn('fixed inset-0 z-50 lg:hidden', !open && 'pointer-events-none')} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={cn('absolute inset-0 bg-strong/50 transition-opacity duration-200', open ? 'opacity-100' : 'opacity-0')}
      />
      <div
        id="menu-principal"
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        {...(open ? {} : { inert: '' })}
        className={cn(
          'absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col gap-5 overflow-y-auto bg-surface p-5 shadow-pop transition-transform duration-250',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between">
          <Logo onClick={onClose} />
          <IconButton ref={closeRef} label="Fechar menu" onClick={onClose}>
            <Icon name="close" size={22} />
          </IconButton>
        </div>

        <SearchBar variant="header" />
        <NavMenu variant="drawer" onNavigate={onClose} />

        <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
          <Button to={NAV_CTA.to} onClick={onClose} block size="lg">{NAV_CTA.label}</Button>
          <Button to={account.to} onClick={onClose} block size="lg" variant="outline" leftIcon={<Icon name="user" size={18} />}>
            {account.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
