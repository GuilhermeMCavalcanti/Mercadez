import { NAV_ACCOUNT, NAV_CTA } from '../../config/navigation';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import Logo from './Logo';
import NavMenu from './NavMenu';
import SearchBar from './SearchBar';

/**
 * HEADER GLOBAL — uma única barra (substitui o header duplo da v1).
 *   ≥ lg : Logo · NavMenu · Busca · [Entrar/Meu perfil] [Seja afiliado]
 *   < lg : ☰ · Logo · (conta)   — busca e links ficam no MobileDrawer
 */
export default function Header({ onOpenMenu, menuOpen }) {
  const { usuario } = useAuth();
  const account = usuario ? NAV_ACCOUNT.user : NAV_ACCOUNT.guest;

  return (
    <header className="sticky top-0 z-40 bg-brand-400 text-strong shadow-soft">
      <div className="mx-auto flex h-16 max-w-page items-center gap-3 px-4 sm:px-6">
        <IconButton
          label="Abrir menu"
          className="-ml-2 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={onOpenMenu}
        >
          <Icon name="menu" size={24} />
        </IconButton>

        <Logo />
        <NavMenu variant="bar" className="ml-4 hidden lg:block" />

        <div className="ml-auto hidden w-full max-w-72 xl:block">
          <SearchBar variant="header" />
        </div>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <Button to={account.to} variant="ghost" size="sm" leftIcon={<Icon name="user" size={18} />} className="max-sm:px-2.5 bg-brand-300 hover:bg-brand-200">
            <span className="max-sm:sr-only">{account.label}</span>
          </Button>
          <Button to={NAV_CTA.to} variant="secondary" size="sm" className="hidden lg:inline-flex">
            {NAV_CTA.label}
          </Button>
        </div>
      </div>
    </header>
  );
}
