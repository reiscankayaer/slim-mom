import { useDispatch } from 'react-redux';
import { saveDailyRate } from '../../redux/calories/operations';
import CalorieForm from '../calorie-form/calorie-form';

// The result is shown in the right side bar, which reads it from the store.
const CalculatorCalorieForm = () => {
  const dispatch = useDispatch();

  return <CalorieForm onSubmit={formData => dispatch(saveDailyRate(formData)).unwrap()} />;
};

export default CalculatorCalorieForm;
