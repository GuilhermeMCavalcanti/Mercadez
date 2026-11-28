import { brl } from '../../lib/format';
import Card from '../ui/Card';
import Panel from '../ui/Panel';

export default function Relacionados({ itens, imagem }) {
  return (
    <Panel title="Produtos relacionados" aria-label="Produtos relacionados">
      <ul className="grid grid-cols-3 gap-4 max-sm:grid-cols-1">
        {itens.map((r) => (
          <li key={r.nome} className="flex">
            <Card tone="sunken" pad="sm" className="flex w-full flex-col items-center gap-2 text-center">
              <img src={imagem} alt="" className="h-18 w-18 object-contain" />
              <span className="text-sm font-bold text-strong">{r.nome}</span>
              <span className="font-extrabold text-success">{brl(r.preco)}</span>
            </Card>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
