import { ROUTES } from '../config/routes';
import { usePageTitle } from '../hooks/usePageTitle';
import Card from '../components/ui/Card';
import { Page } from '../components/ui/Container';
import { PageHeading } from '../components/ui/Headings';
import TextLink from '../components/ui/TextLink';

const PARAGRAFOS = [
  'O Mercadez nasceu com o propósito de transformar a rotina de pequenos estabelecimentos comerciais, oferecendo uma plataforma prática e eficiente para o controle de estoque, gestão de fornecedores e comparação de preços. Nosso objetivo é facilitar o dia a dia de lojistas e consumidores, promovendo economia de tempo e recursos.',
  'Acreditamos que a informação é uma ferramenta poderosa. Por isso, trabalhamos com base na ética e na imparcialidade, fornecendo dados precisos e confiáveis para apoiar decisões mais inteligentes no comércio local.',
  'Nos próximos anos, queremos ser referência no mercado como uma solução organizacional completa, ajudando estabelecimentos e clientes a economizar, evitar deslocamentos desnecessários e acessar melhores oportunidades de compra.',
  'ODS 17 (Parcerias e Meios de Implementação) é nosso norte, pois acreditamos que a colaboração entre tecnologia, comércio e comunidade é o caminho para o desenvolvimento sustentável.',
  'Os mercados desse site são fictícios, usados apenas para demonstração e ilustração. Não somos afiliados, nem temos parceria com nenhum mercado ou rede de supermercados.',
];

const EQUIPE = [
  { img: '/images/icons/gilerme.png', nome: 'Guilherme' },
  { img: '/images/icons/euproa.png', nome: 'Leonardo' },
  { img: '/images/icons/teago.png', nome: 'Tiago' },
];

export default function SobrePage() {
  usePageTitle('Sobre nós');
  return (
    <Page width="prose">
      <PageHeading title="Sobre nós" subtitle="Comparar preços, apoiar o comércio local." />
      <Card pad="lg">
        <div className="space-y-5 text-lg text-body">
          {PARAGRAFOS.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <p>
            Todo esse projeto foi desenvolvido pelos alunos Tiago Pereira Dias, Guilherme Morais e Leonardo de Souza. Se deseja entrar em contato, acesse{' '}
            <TextLink to={ROUTES.faleConosco}>Fale conosco</TextLink>.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-3 gap-4 max-sm:grid-cols-1">
          {EQUIPE.map((m) => (
            <li key={m.nome}>
              <figure>
                <img src={m.img} alt={`Foto de ${m.nome}`} className="aspect-square w-full rounded-card object-cover shadow-card" />
                <figcaption className="mt-2 text-center font-bold text-strong">{m.nome}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  );
}
