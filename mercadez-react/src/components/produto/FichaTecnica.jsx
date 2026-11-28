import Panel from '../ui/Panel';

export default function FichaTecnica({ ficha }) {
  return (
    <Panel title="Ficha técnica" aria-label="Ficha técnica do produto">
      <dl className="grid grid-cols-2 gap-x-8 max-sm:grid-cols-1">
        {ficha.map(([label, valor]) => (
          <div key={label} className="flex flex-col gap-0.5 border-b border-line py-3 last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
            <dt className="text-xs font-bold text-muted">{label}</dt>
            <dd className="text-base font-bold text-strong">{valor}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
