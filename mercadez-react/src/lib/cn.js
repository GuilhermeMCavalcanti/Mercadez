/** Junta classes ignorando valores falsos: cn('a', cond && 'b') */
export const cn = (...classes) => classes.flat().filter(Boolean).join(' ');
