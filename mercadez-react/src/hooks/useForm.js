import { useCallback, useState } from 'react';
import { validate } from '../lib/validators';

/**
 * Padrão único de formulário do projeto.
 *   const form = useForm({ initial, rules, idPrefix, onSubmit });
 *   <TextField label="Email" {...form.bind('email')} />
 */
export function useForm({ initial, rules = {}, idPrefix = '', onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }

  const setField = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }, []);

  const bind = (name, { mask } = {}) => ({
    id: `${idPrefix}${name}`,
    name,
    value: values[name] ?? '',
    onChange: (e) => setField(name, mask ? mask(e.target.value) : e.target.value),
    error: errors[name],
  });

  const reset = useCallback(() => {
    setValues(initial);
    setErrors({});
  }, [initial]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, rules);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    setStatus(null);
    try {
      await onSubmit(values, { reset, setStatus, setValues });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Algo deu errado.' });
    } finally {
      setSubmitting(false);
    }
  };

  return { values, setValues, errors, bind, handleSubmit, submitting, status, setStatus, reset };
}
