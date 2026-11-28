import { cn } from '../../lib/cn';

/**
 * CARD — superfície padrão. API compatível com a v1 (`pad`, `lift`, `as`) + `tone`.
 * Composição opcional: <Card.Header/> <Card.Title/> <Card.Body/> <Card.Footer/>
 */
const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8 max-sm:p-5',
};

const tones = {
  default: 'bg-surface shadow-card',
  outlined: 'bg-surface border border-line',
  sunken: 'bg-sunken',
  brand: 'bg-brand-50 border border-brand-200',
};

export default function Card({ as: Tag = 'div', pad = 'md', tone = 'default', lift = false, className, ...props }) {
  return (
    <Tag
      className={cn('rounded-card', tones[tone], paddings[pad], lift && 'hover-lift', className)}
      {...props}
    />
  );
}

Card.Header = function CardHeader({ className, ...props }) {
  return <div className={cn('mb-4 flex flex-wrap items-start justify-between gap-3', className)} {...props} />;
};
Card.Title = function CardTitle({ as: Tag = 'h2', className, ...props }) {
  return <Tag className={cn('text-xl font-extrabold', className)} {...props} />;
};
Card.Body = function CardBody({ className, ...props }) {
  return <div className={cn(className)} {...props} />;
};
Card.Footer = function CardFooter({ className, ...props }) {
  return <div className={cn('mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4', className)} {...props} />;
};
