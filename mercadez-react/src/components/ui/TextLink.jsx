import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

/** Link de texto. brand-700 garante contraste ≥ 4.5:1 sobre fundos claros. */
export default function TextLink({ to, href, className, ...props }) {
  const classes = cn('font-bold text-brand-700 underline-offset-4 hover:underline hover:text-brand-800', className);
  return to ? <Link to={to} className={classes} {...props} /> : <a href={href} className={classes} {...props} />;
}
