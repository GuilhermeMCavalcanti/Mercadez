import { forwardRef } from 'react';
import Field, { fieldDescribedBy } from './Field';
import { Input, Textarea } from './Input';

/**
 * TextField = Field + Input/Textarea. É o que os formulários usam com
 * form.bind('campo'). Mantém a API da v1 (`as="textarea"`, `wrapperClassName`).
 */
const TextField = forwardRef(function TextField(
  { label, id, error, hint, required, as, className, wrapperClassName = 'mb-4', ...props },
  ref,
) {
  const Control = as === 'textarea' ? Textarea : Input;
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={wrapperClassName}>
      <Control
        ref={ref}
        id={id}
        invalid={!!error}
        required={required}
        aria-describedby={fieldDescribedBy(id, { hint, error })}
        className={className}
        {...props}
      />
    </Field>
  );
});

export default TextField;
