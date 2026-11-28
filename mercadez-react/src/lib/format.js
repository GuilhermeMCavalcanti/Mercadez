export const formatarPreco = (valor) => {
  if (valor === null || valor === undefined || valor === '') return '—';
  return Number(valor).toFixed(2).replace('.', ',');
};

export const brl = (valor) => `R$ ${formatarPreco(valor)}`;

/** "29,00" | "1.299,90" -> 29 | 1299.9 */
export const parsePreco = (texto) =>
  Number(String(texto).trim().replace(/\./g, '').replace(',', '.'));

const somenteDigitos = (v) => String(v).replace(/\D/g, '');

export const maskCpf = (v) =>
  somenteDigitos(v)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');

export const maskCnpj = (v) =>
  somenteDigitos(v)
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');

export const maskTelefone = (v) => {
  const d = somenteDigitos(v).slice(0, 11);
  if (d.length <= 10) return d.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
  return d.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
};

export const mascararCpf = (cpf) => {
  const limpo = somenteDigitos(cpf);
  if (limpo.length !== 11) return cpf;
  return `***.${limpo.slice(3, 6)}.${limpo.slice(6, 9)}-**`;
};
