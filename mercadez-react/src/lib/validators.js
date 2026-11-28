/**
 * Regras de validação: cada regra recebe (valor, todosValores) e devolve
 * uma mensagem de erro ou undefined. Use com useForm({ rules }).
 */
const digits = (v) => String(v ?? '').replace(/\D/g, '');

export const required = (msg = 'Campo obrigatório.') => (v) =>
  String(v ?? '').trim() ? undefined : msg;

export const email = (msg = 'Informe um e-mail válido.') => (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v ?? '').trim()) ? undefined : msg;

export const minLength = (n, msg) => (v) =>
  String(v ?? '').length >= n ? undefined : msg ?? `Mínimo de ${n} caracteres.`;

export const positiveNumber = (msg = 'Informe um valor maior que zero.') => (v) =>
  Number(v) > 0 ? undefined : msg;

export const nonNegativeNumber = (msg = 'Informe um valor válido.') => (v) =>
  v !== '' && Number(v) >= 0 ? undefined : msg;

export const cpf = (msg = 'CPF inválido.') => (v) => {
  const d = digits(v);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return msg;
  const calc = (len) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]) ? undefined : msg;
};

export const cnpj = (msg = 'CNPJ inválido.') => (v) => {
  const d = digits(v);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return msg;
  const calc = (len) => {
    const pesos = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = pesos.reduce((acc, p, i) => acc + Number(d[i]) * p, 0);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === Number(d[12]) && calc(13) === Number(d[13]) ? undefined : msg;
};

export const telefone = (msg = 'Telefone inválido.') => (v) => {
  const n = digits(v).length;
  return n === 10 || n === 11 ? undefined : msg;
};

/** Roda as regras de cada campo e devolve { campo: mensagem } */
export function validate(values, rules = {}) {
  const errors = {};
  for (const [campo, lista] of Object.entries(rules)) {
    for (const regra of lista) {
      const msg = regra(values[campo], values);
      if (msg) {
        errors[campo] = msg;
        break;
      }
    }
  }
  return errors;
}
