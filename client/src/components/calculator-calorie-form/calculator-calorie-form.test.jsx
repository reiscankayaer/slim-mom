import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { selectDailyRate, selectNotAllowedProducts } from '../../redux/calories/selectors';
import { createStore } from '../../redux/store';
import { api } from '../../services/api';
import CalculatorCalorieForm from './calculator-calorie-form';

const fill = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const submitFilledForm = () => {
  const store = createStore();
  render(
    <Provider store={store}>
      <CalculatorCalorieForm />
    </Provider>
  );
  fill('Height *', '170');
  fill('Age *', '30');
  fill('Current weight *', '70');
  fill('Desired weight *', '60');
  fireEvent.click(screen.getByLabelText('Male'));
  fireEvent.click(screen.getByRole('button', { name: 'Start losing weight' }));
  return store;
};

beforeEach(() => localStorage.clear());

test('saves the daily rate to the account and keeps it in the store', async () => {
  const data = { dailyRate: 1517.5, notAllowedProducts: ['flour'] };
  const post = vi.spyOn(api, 'post').mockResolvedValue({ data });
  const store = submitFilledForm();

  await waitFor(() => expect(selectDailyRate(store.getState())).toBe(1517.5));
  expect(selectNotAllowedProducts(store.getState())).toEqual(['flour']);
  expect(post).toHaveBeenCalledWith('/calories/private', {
    gender: 'male',
    height: 170,
    age: 30,
    currentWeight: 70,
    desiredWeight: 60,
    bloodType: 1,
  });
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('shows the server message when the result is not saved', async () => {
  const message = 'Not authorized';
  vi.spyOn(api, 'post').mockRejectedValue({ response: { status: 401, data: { message } } });
  submitFilledForm();

  expect((await screen.findByRole('alert')).textContent).toBe(message);
});
