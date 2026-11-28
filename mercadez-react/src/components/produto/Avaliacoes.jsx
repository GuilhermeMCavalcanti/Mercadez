import Avatar from '../ui/Avatar';
import Panel from '../ui/Panel';
import Stars from '../ui/Stars';

export default function Avaliacoes({ avaliacao, avaliacoes }) {
  const { nota, distribuicao } = avaliacao;
  const total = distribuicao.reduce((a, b) => a + b, 0);

  return (
    <Panel title="Avaliações dos consumidores" aria-label="Avaliações dos consumidores">
      <div className="mb-6 flex flex-wrap items-center gap-8 border-b border-line pb-6">
        <div className="flex min-w-24 flex-col items-center gap-1.5">
          <span className="text-5xl font-extrabold leading-none text-strong">{nota}</span>
          <Stars value={nota} />
          <span className="text-sm text-muted">{total} avaliações</span>
        </div>
        <ul className="flex min-w-48 flex-1 flex-col gap-1.5">
          {distribuicao.map((qtd, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted">
              <span className="w-6">{5 - i}★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-pill bg-sunken">
                <div className="h-full rounded-pill bg-brand-400" style={{ width: `${(qtd / total) * 100}%` }} />
              </div>
              <span className="w-8 text-right">{qtd}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col divide-y divide-line">
        {avaliacoes.map((a) => (
          <article key={a.nome} className="py-5 first:pt-0 last:pb-0">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <Avatar letter={a.nome[0]} />
              <div>
                <p className="font-bold text-strong">{a.nome}</p>
                <Stars value={a.nota} size={16} />
              </div>
              <span className="ml-auto text-sm text-muted">{a.data}</span>
            </div>
            <p className="text-base text-body">{a.texto}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
