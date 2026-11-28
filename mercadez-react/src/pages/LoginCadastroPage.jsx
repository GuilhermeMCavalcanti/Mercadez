import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { usePageTitle } from '../hooks/usePageTitle';
import { maskCpf } from '../lib/format';
import { cpf, email, minLength, required } from '../lib/validators';
import { authApi } from '../services/mercadez';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { PageHeading } from '../components/ui/Headings';
import Notice from '../components/ui/Notice';
import TextField from '../components/ui/TextField';

function LoginForm() {
  const { entrar } = useAuth();
  const navigate = useNavigate();
  const form = useForm({
    idPrefix: 'login-',
    initial: { email: '', senha: '' },
    rules: { email: [required('Informe seu e-mail.'), email()], senha: [required('Informe sua senha.')] },
    onSubmit: async (v) => {
      const data = await authApi.entrar(v);
      // ⚠ Formato da resposta assumido: { token, usuario } ou o próprio usuário com token.
      const usuario = data?.usuario ?? data;
      entrar({ ...usuario, token: data?.token ?? usuario?.token });
      navigate(ROUTES.perfil);
    },
  });

  return (
    <Card as="section" pad="lg" className="flex-1" aria-labelledby="titulo-login">
      <h2 id="titulo-login" className="text-2xl font-extrabold">Entrar</h2>
      <p className="mb-6 mt-1 text-muted">Acesse sua conta no Mercadez.</p>
      <form onSubmit={form.handleSubmit} noValidate>
        <TextField label="E-mail" type="email" placeholder="seu@email.com" autoComplete="email" {...form.bind('email')} />
        <TextField label="Senha" type="password" placeholder="Sua senha" autoComplete="current-password" wrapperClassName="mb-6" {...form.bind('senha')} />
        {form.status && <Notice tone={form.status.type} className="mb-4">{form.status.message}</Notice>}
        <Button type="submit" block size="lg" isLoading={form.submitting}>Entrar</Button>
      </form>
    </Card>
  );
}

function CadastroForm() {
  const form = useForm({
    idPrefix: 'cadastro-',
    initial: { nome: '', email: '', cpf: '', senha: '' },
    rules: {
      nome: [required('Informe seu nome.')],
      email: [required('Informe seu e-mail.'), email()],
      cpf: [required('Informe seu CPF.'), cpf()],
      senha: [required('Crie uma senha.'), minLength(6, 'A senha precisa ter pelo menos 6 caracteres.')],
    },
    onSubmit: async (v, { reset, setStatus }) => {
      await authApi.cadastrar(v);
      setStatus({ type: 'success', message: 'Cadastro realizado! Agora é só entrar na sua conta.' });
      reset();
    },
  });

  return (
    <Card as="section" pad="lg" className="flex-1" aria-labelledby="titulo-cadastro">
      <h2 id="titulo-cadastro" className="text-2xl font-extrabold">Criar conta</h2>
      <p className="mb-6 mt-1 text-muted">Cadastre-se para salvar suas listas.</p>
      <form onSubmit={form.handleSubmit} noValidate>
        <TextField label="Nome de usuário" placeholder="Como devemos te chamar?" autoComplete="name" {...form.bind('nome')} />
        <TextField label="E-mail" type="email" placeholder="seu@email.com" autoComplete="email" {...form.bind('email')} />
        <TextField label="CPF" placeholder="000.000.000-00" inputMode="numeric" maxLength={14} {...form.bind('cpf', { mask: maskCpf })} />
        <TextField label="Senha" type="password" placeholder="Mínimo de 6 caracteres" autoComplete="new-password" wrapperClassName="mb-6" {...form.bind('senha')} />
        {form.status && <Notice tone={form.status.type} className="mb-4">{form.status.message}</Notice>}
        <Button type="submit" block size="lg" isLoading={form.submitting}>Cadastrar</Button>
      </form>
    </Card>
  );
}

export default function LoginCadastroPage() {
  usePageTitle('Entrar ou cadastrar');
  return (
    <Page width="xl">
      <PageHeading align="center" title="Bem-vindo ao Mercadez" subtitle="Acesse sua conta ou crie uma nova." />
      <div className="flex items-stretch max-md:flex-col">
        <LoginForm />
        <div aria-hidden="true" className="mx-6 w-px self-stretch bg-linear-to-b from-transparent via-line-strong to-transparent max-md:hidden" />
        <div aria-hidden="true" className="my-6 hidden items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-line-strong after:h-px after:flex-1 after:bg-line-strong max-md:flex">ou</div>
        <CadastroForm />
      </div>
    </Page>
  );
}
