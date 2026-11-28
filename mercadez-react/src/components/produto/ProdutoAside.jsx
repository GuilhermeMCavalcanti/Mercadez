import { useState } from 'react';
import { MERCADOS, resumoPrecos } from '../../data/produtos';
import { useShare } from '../../hooks/useShare';
import { brl } from '../../lib/format';
import { cn } from '../../lib/cn';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Notice from '../ui/Notice';
import Panel from '../ui/Panel';
import TextField from '../ui/TextField';
import Widget from '../ui/Widget';

function Stat({ label, valor, sub, destaque }) {
  return (
    <div className={cn('flex flex-col gap-0.5 rounded-card p-4', destaque ? 'border border-brand-200 bg-brand-100' : 'bg-sunken')}>
      <span className="text-xs font-bold text-muted">{label}</span>
      <span className="text-2xl font-extrabold text-strong">{valor}</span>
      <span className="text-xs text-muted">{sub}</span>
    </div>
  );
}

export function Estatisticas({ produto }) {
  const { melhor, pior, media, ordenadas } = resumoPrecos(produto);
  return (
    <Panel title="Estatísticas" aria-label="Estatísticas de preço">
      <div className="grid grid-cols-2 gap-3">
        <Stat destaque label="Menor preço" valor={brl(melhor.preco)} sub={MERCADOS[melhor.mercado].curto} />
        <Stat label="Maior preço" valor={brl(pior.preco)} sub={MERCADOS[pior.mercado].curto} />
        <Stat label="Preço médio" valor={brl(media)} sub="na região" />
        <Stat label="Mercados" valor={ordenadas.length} sub="monitorados" />
      </div>
    </Panel>
  );
}

export function AlertaPreco({ nome }) {
  const [preco, setPreco] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);

  const criar = (e) => {
    e.preventDefault();
    if (!preco || !email) return setMsg({ tone: 'error', text: 'Preencha o preço alvo e o e-mail.' });
    // TODO: enviar ao backend quando existir endpoint de alertas
    setMsg({ tone: 'success', text: `Alerta criado! Avisaremos quando ${nome} ficar abaixo de ${brl(parseFloat(preco))}.` });
  };

  return (
    <Widget title="Alerta de preço" aria-label="Criar alerta de preço">
      <p className="mb-4 text-sm text-muted">Avise-me quando o preço cair abaixo de:</p>
      <form onSubmit={criar} noValidate>
        <TextField label="Preço alvo (R$)" type="number" min="0" step="0.01" id="alerta-preco" placeholder="Ex: 4,50" value={preco} onChange={(e) => setPreco(e.target.value)} />
        <TextField label="Seu e-mail" type="email" id="alerta-email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button type="submit" block leftIcon={<Icon name="bell" size={18} />}>Criar alerta gratuito</Button>
      </form>
      {msg && <Notice tone={msg.tone} className="mt-4">{msg.text}</Notice>}
    </Widget>
  );
}

export function MercadosProximos({ produto }) {
  const proximos = [...produto.ofertas]
    .sort((a, b) => parseFloat(MERCADOS[a.mercado].distancia) - parseFloat(MERCADOS[b.mercado].distancia))
    .slice(0, 3);
  return (
    <Widget title="Mercados próximos" aria-label="Mercados mais próximos">
      <ul className="flex flex-col gap-2.5">
        {proximos.map((o) => (
          <li key={o.mercado} className="flex items-center justify-between gap-2 rounded-control bg-sunken px-3.5 py-3">
            <div>
              <p className="font-bold text-strong">{MERCADOS[o.mercado].curto}</p>
              <p className="flex items-center gap-1 text-xs text-muted"><Icon name="pin" size={14} />{MERCADOS[o.mercado].distancia}</p>
            </div>
            <span className="font-extrabold text-success">{brl(o.preco)}</span>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

export function CompartilharWidget({ titulo }) {
  const { whatsapp, copiarLink, copiado } = useShare(titulo);
  return (
    <Widget title="Compartilhar">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={whatsapp} leftIcon={<Icon name="message" size={16} />} className="flex-1">WhatsApp</Button>
        <Button variant="outline" size="sm" onClick={copiarLink} leftIcon={<Icon name={copiado ? 'check' : 'link'} size={16} />} className="flex-1">
          {copiado ? 'Copiado!' : 'Copiar link'}
        </Button>
      </div>
    </Widget>
  );
}

export function InfoNutricional({ nutricional }) {
  return (
    <Widget title="Informação nutricional" aria-label="Informação nutricional resumida">
      <p className="mb-3 text-sm text-muted">{nutricional.porcao}</p>
      <dl className="flex flex-col gap-2 text-sm">
        {nutricional.itens.map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-line pb-2 last:border-b-0 last:pb-0">
            <dt>{k}</dt><dd className="font-bold text-strong">{v}</dd>
          </div>
        ))}
      </dl>
    </Widget>
  );
}
