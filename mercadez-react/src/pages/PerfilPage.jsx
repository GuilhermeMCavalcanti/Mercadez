import { Navigate, useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuth } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { mascararCpf } from '../lib/format';
import { AcaoCard, InfoRow, ListaSalvaItem } from '../components/perfil/PerfilParts';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/Headings';

const ACOES = [
  { to: ROUTES.ofertas, icon: 'tag', label: 'Ver ofertas' },
  { to: ROUTES.listas, icon: 'list', label: 'Minhas listas' },
  { to: ROUTES.notificacoes, icon: 'bell', label: 'Notificações' },
  { to: ROUTES.categorias, icon: 'grid', label: 'Categorias' },
  { to: ROUTES.afiliado, icon: 'users', label: 'Seja afiliado' },
  { to: ROUTES.faleConosco, icon: 'message', label: 'Fale conosco' },
];

// Placeholder visual — o original também era estático. Trocar por dados da API.
const LISTAS_SALVAS = [
  { nome: 'Compras do mês', meta: '8 itens · atualizada há 2 dias', tag: 'Mensal' },
  { nome: 'Dieta semanal', meta: '5 itens · atualizada hoje', tag: 'Semanal' },
  { nome: 'Churrasco', meta: '12 itens · atualizada há 5 dias', tag: 'Evento' },
];

export default function PerfilPage() {
  usePageTitle('Meu perfil');
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  if (!usuario) return <Navigate to={ROUTES.login} replace />;

  const nome = usuario.nome || usuario.name || 'Usuário';
  const email = usuario.email || '—';
  const membroDesde = usuario.dataCadastro
    ? new Date(usuario.dataCadastro).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    : 'Junho de 2025';

  const handleSair = () => {
    if (window.confirm('Deseja realmente sair da sua conta?')) {
      sair();
      navigate(ROUTES.login);
    }
  };

  return (
    <Page width="lg">
      <Card pad="lg" className="mb-10 flex flex-wrap items-center gap-6">
        <Avatar gradient size="lg" letter={nome.charAt(0).toUpperCase()} />
        <div>
          <h1 className="text-2xl font-extrabold">{nome}</h1>
          <p className="text-muted">{email}</p>
          <Badge tone="brand" size="md" className="mt-2">Membro Mercadez</Badge>
        </div>
        <Button variant="outline" onClick={handleSair} className="sm:ml-auto">Sair da conta</Button>
      </Card>

      <SectionHeading rule>Acesso rápido</SectionHeading>
      <ul className="mb-10 grid grid-cols-3 gap-4 max-sm:grid-cols-2">
        {ACOES.map((a) => <li key={a.label} className="flex"><AcaoCard {...a} /></li>)}
      </ul>

      <SectionHeading rule>Dados da conta</SectionHeading>
      <Card pad="md" className="mb-10">
        <dl>
          <InfoRow label="Nome" value={nome} />
          <InfoRow label="E-mail" value={email} />
          <InfoRow label="CPF" value={usuario.cpf ? mascararCpf(usuario.cpf) : '—'} />
          <InfoRow label="Membro desde" value={membroDesde} />
        </dl>
      </Card>

      <SectionHeading rule>Listas salvas</SectionHeading>
      <ul className="flex flex-col gap-3">
        {LISTAS_SALVAS.map((l) => <ListaSalvaItem key={l.nome} {...l} />)}
      </ul>
    </Page>
  );
}
