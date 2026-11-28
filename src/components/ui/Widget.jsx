import Card from './Card';

/** WIDGET — cartão lateral com título. */
export default function Widget({ title, children, ...props }) {
  return (
    <Card as="section" {...props}>
      <h2 className="mb-4 text-base font-extrabold">{title}</h2>
      {children}
    </Card>
  );
}
