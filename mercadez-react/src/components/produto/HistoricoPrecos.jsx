import { useId } from 'react';
import { MESES } from '../../data/produtos';
import { brl } from '../../lib/format';
import Panel from '../ui/Panel';

const H = 152;
const W = 700;
const fmtTick = (v) => `R$ ${Number(v.toFixed(1)).toString().replace('.', ',')}`;

/** Gráfico de linhas em SVG puro; os pontos são calculados a partir dos valores. */
function Serie({ valores, min, max, cor, gradId }) {
  const pts = valores.map((v, i) => [(i * W) / (valores.length - 1), ((max - v) / (max - min)) * H]);
  const linha = pts.map((p) => p.join(',')).join(' ');
  const [lx, ly] = pts[pts.length - 1];
  return (
    <>
      <polygon fill={`url(#${gradId})`} points={`${linha} ${W},${H} 0,${H}`} />
      <polyline fill="none" strokeWidth="2.5" strokeLinejoin="round" points={linha} style={{ stroke: cor }} />
      <circle cx={lx} cy={ly} r="5" strokeWidth="2" style={{ fill: cor, stroke: 'var(--color-surface)' }} />
    </>
  );
}

export default function HistoricoPrecos({ historico }) {
  const uid = useId().replace(/:/g, '');
  const { min, max, media, minimo } = historico;
  const ticks = [max, max - (max - min) / 3, max - (2 * (max - min)) / 3, min];
  const series = [
    { label: 'Preço médio regional', cor: 'var(--color-brand-500)', cls: 'bg-brand-500', valores: media, id: `m${uid}` },
    { label: 'Menor preço', cor: 'var(--color-success)', cls: 'bg-success', valores: minimo, id: `n${uid}` },
  ];
  const resumo =
    `Histórico de seis meses. Preço médio de ${brl(media[0])} para ${brl(media[media.length - 1])}; ` +
    `menor preço de ${brl(minimo[0])} para ${brl(minimo[minimo.length - 1])}.`;

  return (
    <Panel title="Histórico de preços" aria-label="Histórico de preços">
      <div className="pb-8">
        <ul className="mb-4 flex flex-wrap gap-5 text-sm text-muted">
          {series.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className={`h-1 w-6 rounded-sm ${s.cls}`} />
              {s.label}
            </li>
          ))}
        </ul>

        <div role="img" aria-label={resumo} className="relative h-48 w-full">
          <div className="absolute bottom-7 left-0 top-0 flex w-14 flex-col items-end justify-between pr-2 text-xs text-muted">
            {ticks.map((t) => <span key={t}>{fmtTick(t)}</span>)}
          </div>
          <div className="absolute bottom-7 left-14 right-0 top-0">
            {[0, 33, 66, 100].map((top) => (
              <div key={top} className="absolute inset-x-0 h-px bg-line" style={{ top: `${top}%` }} />
            ))}
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className="h-full w-full overflow-visible">
              <defs>
                {series.map((s) => (
                  <linearGradient key={s.id} id={s.id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" style={{ stopColor: s.cor, stopOpacity: 0.25 }} />
                    <stop offset="100%" style={{ stopColor: s.cor, stopOpacity: 0.02 }} />
                  </linearGradient>
                ))}
              </defs>
              {series.map((s) => (
                <Serie key={s.id} valores={s.valores} min={min} max={max} cor={s.cor} gradId={s.id} />
              ))}
            </svg>
          </div>
          <div className="absolute bottom-0 left-14 right-0 flex justify-between px-[2%] text-xs text-muted">
            {MESES.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>
    </Panel>
  );
}
