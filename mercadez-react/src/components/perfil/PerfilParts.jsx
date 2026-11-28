import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Icon from '../ui/Icon';

export function InfoRow({ label, value }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-3.5 last:border-b-0">
      <dt className="min-w-32 text-sm font-bold text-muted">{label}</dt>
      <dd className="flex-1 text-base font-bold text-strong">{value}</dd>
    </div>
  );
}

export function AcaoCard({ to, icon, label }) {
  return (
    <Card as={Link} to={to} lift pad="none" className="flex w-full flex-col items-center gap-3 px-4 py-6 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-800">
        <Icon name={icon} size={24} />
      </span>
      <span className="text-sm font-bold text-strong">{label}</span>
    </Card>
  );
}

export function ListaSalvaItem({ nome, meta, tag }) {
  return (
    <li>
      <Card tone="outlined" pad="none" className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="font-bold text-strong">{nome}</p>
          <p className="text-sm text-muted">{meta}</p>
        </div>
        <span className="rounded-pill bg-sunken px-3 py-1 text-xs font-bold text-body">{tag}</span>
      </Card>
    </li>
  );
}
