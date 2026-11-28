import { MERCADOS, resumoPrecos } from '../../data/produtos';
import { ROUTES } from '../../config/routes';
import { brl } from '../../lib/format';
import { cn } from '../../lib/cn';
import Badge from '../ui/Badge';
import Notice from '../ui/Notice';
import Panel from '../ui/Panel';
import { Table, Td, Th, THead, Tr } from '../ui/Table';
import TextLink from '../ui/TextLink';

export default function ComparacaoPrecos({ produto }) {
  const { ordenadas } = resumoPrecos(produto);

  return (
    <Panel id="comparacao" title="Comparação de preços" flush aria-label="Comparação de preços por mercado">
      <Table>
        <caption className="sr-only">Preço de {produto.nomeCurto} em cada supermercado, do mais barato ao mais caro</caption>
        <THead>
          <Th>Supermercado</Th>
          <Th>Preço</Th>
          <Th className="max-sm:hidden">Distância</Th>
          <Th>Atualizado</Th>
        </THead>
        <tbody>
          {ordenadas.map((o, i) => {
            const m = MERCADOS[o.mercado];
            const melhor = i === 0;
            return (
              <Tr key={o.mercado} highlight={melhor}>
                <Td>
                  <span className="flex flex-wrap items-center gap-2 font-bold text-strong">
                    {m.nome}
                    {melhor && <Badge tone="success" variant="solid">Melhor preço</Badge>}
                  </span>
                </Td>
                <Td><span className={cn('text-base font-extrabold', melhor ? 'text-success' : 'text-strong')}>{brl(o.preco)}</span></Td>
                <Td className="max-sm:hidden text-muted">{m.distancia}</Td>
                <Td className="text-muted">{o.atualizado}</Td>
              </Tr>
            );
          })}
        </tbody>
      </Table>
      <Notice tone="legal" className="m-6">
        Nomes fictícios para fins demonstrativos. <TextLink to={ROUTES.sobre}>Saiba mais</TextLink>
      </Notice>
    </Panel>
  );
}
