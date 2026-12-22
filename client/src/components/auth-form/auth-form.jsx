import { useState } from 'react';
import Button from '../button/button';
import Input from '../input/input';
import styles from './auth-form.module.css';

const readValues = form => {
  const values = Object.fromEntries(new FormData(form));
  // Spaces are allowed in a password, so it is sent as typed.
  Object.keys(values).forEach(key => {
    if (key !== 'password') values[key] = values[key].trim();
  });
  return values;
};

// Shared by the login and registration forms. onSubmit must reject with the message to show.
const AuthForm = ({ title, notice, fields, validate, onSubmit, submitLabel, link }) => {
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = ({ target }) => {
    if (errors[target.name]) setErrors({ ...errors, [target.name]: undefined });
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const values = readValues(form);
    const newErrors = validate(values);
    setErrors(newErrors);
    setFormError('');

    const firstInvalid = fields.find(({ name }) => newErrors[name]);
    if (firstInvalid) {
      form.elements[firstInvalid.name].focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (message) {
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} onChange={handleChange} noValidate>
      <h1 className={styles.title}>{title}</h1>
      {notice && (
        <p className={styles.notice} role="status">
          {notice}
        </p>
      )}
      <div className={styles.fields}>
        {fields.map(field => (
          <Input key={field.name} {...field} error={errors[field.name]} required />
        ))}
        {formError && (
          <p className={styles.error} role="alert">
            {formError}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
        <Button variant="outline" to={link.to}>
          {link.label}
        </Button>
      </div>
    </form>
  );
};

export default AuthForm;
