import { useForm } from '../hooks/useForm';
import { usePageTitle } from '../hooks/usePageTitle';
import { maskCnpj, maskTelefone } from '../lib/format';
import { cnpj, email, minLength, nonNegativeNumber, required, telefone } from '../lib/validators';
import { afiliadosApi } from '../services/mercadez';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { PageHeading } from '../components/ui/Headings';
import Notice from '../components/ui/Notice';
import TextField from '../components/ui/TextField';

const INITIAL = {
  nomeProprietario: '', email: '', cnpj: '', endereco: '',
  telefone: '', mercado: '', categoria: '', funcionarios: '', senha: '',
};

export default function CadastroAfiliadoPage() {
  usePageTitle('Seja afiliado');
  const form = useForm({
    idPrefix: 'af-',
    initial: INITIAL,
    rules: {
      nomeProprietario: [required('Informe o nome do proprietário.')],
      email: [required('Informe o e-mail.'), email()],
      cnpj: [required('Informe o CNPJ.'), cnpj()],
      endereco: [required('Informe o endereço.')],
      telefone: [required('Informe o telefone.'), telefone()],
      mercado: [required('Informe o nome do mercado.')],
      categoria: [required('Informe a categoria.')],
      funcionarios: [nonNegativeNumber('Informe o número de funcionários.')],
      senha: [required('Crie uma senha.'), minLength(6, 'A senha precisa ter pelo menos 6 caracteres.')],
    },
    onSubmit: async (v, { reset, setStatus }) => {
      await afiliadosApi.cadastrar({ ...v, funcionarios: Number(v.funcionarios) });
      setStatus({ type: 'success', message: 'Cadastro enviado com sucesso!' });
      reset();
    },
  });
  const f = form.bind;

  return (
    <Page width="md">
      <PageHeading align="center" title="Seja um afiliado" subtitle="Cadastre seu mercado no Mercadez." />
      <Card pad="lg">
        <h2 className="text-2xl font-extrabold">Dados do estabelecimento</h2>
        <p className="mb-6 mt-1 text-muted">Preencha as informações do seu mercado.</p>
        <form onSubmit={form.handleSubmit} noValidate className="grid grid-cols-2 gap-x-4 max-sm:grid-cols-1">
          <TextField wrapperClassName="col-span-full mb-4" label="Nome do proprietário" placeholder="Nome completo" autoComplete="name" {...f('nomeProprietario')} />
          <TextField label="E-mail" type="email" placeholder="seu@email.com" autoComplete="email" {...f('email')} />
          <TextField label="CNPJ" placeholder="00.000.000/0000-00" inputMode="numeric" {...f('cnpj', { mask: maskCnpj })} />
          <TextField wrapperClassName="col-span-full mb-4" label="Endereço" placeholder="Rua, número, bairro, cidade" autoComplete="street-address" {...f('endereco')} />
          <TextField label="Telefone" placeholder="(00) 00000-0000" inputMode="tel" autoComplete="tel" {...f('telefone', { mask: maskTelefone })} />
          <TextField label="Nome do mercado" placeholder="Nome do estabelecimento" {...f('mercado')} />
          <TextField label="Categoria" placeholder="Ex: Supermercado, Hortifruti" {...f('categoria')} />
          <TextField label="Número de funcionários" type="number" min="0" placeholder="Ex: 10" {...f('funcionarios')} />
          <TextField wrapperClassName="col-span-full mb-4" label="Senha" type="password" placeholder="Mínimo de 6 caracteres" autoComplete="new-password" {...f('senha')} />
          <div className="col-span-full mt-2">
            {form.status && <Notice tone={form.status.type} className="mb-4">{form.status.message}</Notice>}
            <Button type="submit" block size="lg" isLoading={form.submitting}>Cadastrar mercado</Button>
          </div>
        </form>
      </Card>
    </Page>
  );
}
