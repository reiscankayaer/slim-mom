import { useId } from 'react';
import styles from './radio-group.module.css';

// options: [{ value: 'female', label: 'Female' }]
const RadioGroup = ({ label, name, options, defaultValue, error }) => {
  const errorId = useId();

  return (
    <fieldset className={styles.group} aria-describedby={error ? errorId : undefined}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.options}>
        {options.map(option => (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              className={styles.radio}
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              required
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default RadioGroup;
