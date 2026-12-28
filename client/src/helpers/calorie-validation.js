// Same limits as server/schemas/calories.js.
const LIMITS = {
  height: { min: 100, max: 250, unit: ' cm', empty: 'Enter your height' },
  age: { min: 18, max: 100, unit: '', empty: 'Enter your age', isWhole: true },
  currentWeight: { min: 20, max: 500, unit: ' kg', empty: 'Enter your current weight' },
  desiredWeight: { min: 20, max: 500, unit: ' kg', empty: 'Enter your desired weight' },
};

const NUMBER_PATTERN = /^\d+([.,]\d+)?$/;

// Accepts both 70.5 and 70,5.
const toNumber = text => (NUMBER_PATTERN.test(text) ? Number(text.replace(',', '.')) : NaN);

const validateNumber = (text, { min, max, unit, empty, isWhole }) => {
  if (!text) return empty;
  const number = toNumber(text);
  if (Number.isNaN(number)) return 'Enter a number';
  if (isWhole && !Number.isInteger(number)) return 'Enter a whole number';
  if (number < min || number > max) return `Enter a number from ${min} to ${max}${unit}`;
};

export const validateCalorieForm = values => {
  const errors = {};
  Object.entries(LIMITS).forEach(([name, limit]) => {
    const message = validateNumber(values[name], limit);
    if (message) errors[name] = message;
  });
  if (!values.bloodType) errors.bloodType = 'Choose your blood type';
  if (!values.gender) errors.gender = 'Choose your gender';
  return errors;
};

export const toCalorieRequest = values => ({
  gender: values.gender,
  height: toNumber(values.height),
  age: toNumber(values.age),
  currentWeight: toNumber(values.currentWeight),
  desiredWeight: toNumber(values.desiredWeight),
  bloodType: Number(values.bloodType),
});
