import { brl } from '../../lib/format';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Table, Td, Th, THead, Tr } from '../ui/Table';

export default function ListaTabela({ itens, removendoId, onEditar, onExcluir }) {
  return (
    <Table>
      <caption className="sr-only">Produtos da sua lista</caption>
      <THead>
        <Th>Produto</Th>
        <Th className="max-sm:hidden">Categoria</Th>
        <Th className="max-sm:hidden">Preço</Th>
        <Th>Qtd.</Th>
        <Th><span className="sr-only">Ações</span></Th>
      </THead>
      <tbody>
        {itens.map((p) => (
          <Tr key={p.id}>
            <Td>
              <div className="font-bold text-strong">{p.nome || '—'}</div>
              {p.marca && <div className="text-xs text-muted">{p.marca}</div>}
              <div className="mt-0.5 font-extrabold text-success sm:hidden">{brl(p.preco)}</div>
            </Td>
            <Td className="max-sm:hidden">{p.categoria ? <Badge tone="neutral">{p.categoria}</Badge> : '—'}</Td>
            <Td className="max-sm:hidden"><span className="font-extrabold text-success">{brl(p.preco)}</span></Td>
            <Td className="font-bold">{p.quantidade ?? 1}</Td>
            <Td>
              <div className="flex flex-wrap justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => onEditar(p.id)} aria-label={`Editar ${p.nome}`}>Editar</Button>
                <Button variant="danger" size="sm" isLoading={removendoId === p.id} onClick={() => onExcluir(p.id)} aria-label={`Excluir ${p.nome}`}>Excluir</Button>
              </div>
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
