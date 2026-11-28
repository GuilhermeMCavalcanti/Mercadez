import Panel from '../ui/Panel';

export default function Descricao({ paragrafos }) {
  return (
    <Panel title="Descrição" aria-label="Descrição do produto">
      <div className="max-w-prose space-y-3 text-base text-body">
        {paragrafos.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
      </div>
    </Panel>
  );
}
