import { useForm } from '../hooks/useForm';
import { usePageTitle } from '../hooks/usePageTitle';
import { email, required } from '../lib/validators';
import { contatoApi } from '../services/mercadez';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { PageHeading } from '../components/ui/Headings';
import Notice from '../components/ui/Notice';
import TextField from '../components/ui/TextField';
import TextLink from '../components/ui/TextLink';

export default function FaleConoscoPage() {
  usePageTitle('Fale conosco');
  const form = useForm({
    idPrefix: 'contato-',
    initial: { nome: '', email: '', mensagem: '' },
    rules: {
      nome: [required('Informe seu nome.')],
      email: [required('Informe seu e-mail.'), email()],
      mensagem: [required('Escreva uma mensagem.')],
    },
    onSubmit: async (v, { reset, setStatus }) => {
      await contatoApi.enviar(v);
      setStatus({ type: 'success', message: 'Mensagem enviada! Entraremos em contato em breve.' });
      reset();
    },
  });

  return (
    <Page width="sm">
      <PageHeading align="center" title="Fale conosco" subtitle="Preencha o formulário e entraremos em contato." />
      <Card pad="lg">
        <form onSubmit={form.handleSubmit} noValidate>
          <TextField label="Seu nome" placeholder="Como podemos te chamar?" autoComplete="name" {...form.bind('nome')} />
          <TextField label="Seu e-mail" type="email" placeholder="seu@email.com" autoComplete="email" {...form.bind('email')} />
          <TextField as="textarea" rows={5} label="Mensagem" placeholder="Conte como podemos ajudar" wrapperClassName="mb-6" {...form.bind('mensagem')} />
          {form.status && <Notice tone={form.status.type} className="mb-4">{form.status.message}</Notice>}
          <Button type="submit" block size="lg" isLoading={form.submitting}>Enviar mensagem</Button>
        </form>
        <p className="mt-8 border-t border-line pt-6 text-center text-muted">
          Contato profissional:<br />
          <TextLink href="mailto:tigo4581@hotmail.com">tigo4581@hotmail.com</TextLink>
        </p>
      </Card>
    </Page>
  );
}
