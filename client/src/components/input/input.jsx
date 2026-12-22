import { useId } from 'react';
import styles from './input.module.css';

// The label lies on the line like a placeholder and moves up when the field is focused or filled.
const Input = ({ label, error, ...props }) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={styles.field}>
      <input
        id={id}
        className={styles.input}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
        placeholder=" "
      />
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
