import { useState } from 'react';
import { toCalorieRequest, validateCalorieForm } from '../../helpers/calorie-validation';
import Button from '../button/button';
import Input from '../input/input';
import RadioGroup from '../radio-group/radio-group';
import styles from './calorie-form.module.css';

const FIELD_ORDER = ['height', 'age', 'currentWeight', 'desiredWeight', 'bloodType', 'gender'];

const BLOOD_TYPES = ['1', '2', '3', '4'].map(value => ({ value, label: value }));

const GENDERS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
];

const readValues = form =>
  Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, value.trim()]));

const focusField = (form, name) => {
  const field = form.elements[name];
  // A radio group is a list, so its first option gets the focus.
  (field instanceof RadioNodeList ? field[0] : field).focus();
};

// Shared by the main and calculator pages. onSubmit must reject with the message to show.
const CalorieForm = ({ onSubmit }) => {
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
    const newErrors = validateCalorieForm(values);
    setErrors(newErrors);
    setFormError('');

    const firstInvalid = FIELD_ORDER.find(name => newErrors[name]);
    if (firstInvalid) {
      focusField(form, firstInvalid);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(toCalorieRequest(values));
    } catch (message) {
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = (name, label, inputMode = 'decimal') => (
    <Input
      name={name}
      label={label}
      error={errors[name]}
      inputMode={inputMode}
      autoComplete="off"
      required
    />
  );

  return (
    <form className={styles.form} onSubmit={handleSubmit} onChange={handleChange} noValidate>
      <h1 className={styles.title}>Calculate your daily calorie intake right now</h1>
      <div className={styles.fields}>
        <div className={styles.column}>
          {renderInput('height', 'Height *')}
          {renderInput('age', 'Age *', 'numeric')}
          {renderInput('currentWeight', 'Current weight *')}
        </div>
        <div className={styles.column}>
          {renderInput('desiredWeight', 'Desired weight *')}
          <RadioGroup
            label="Blood type *"
            name="bloodType"
            options={BLOOD_TYPES}
            defaultValue="1"
            error={errors.bloodType}
          />
          <RadioGroup label="Gender *" name="gender" options={GENDERS} error={errors.gender} />
        </div>
      </div>
      {formError && (
        <p className={styles.error} role="alert">
          {formError}
        </p>
      )}
      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting}>
          Start losing weight
        </Button>
      </div>
    </form>
  );
};

export default CalorieForm;
