import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { selectDailyRate, selectNotAllowedProducts } from '../../redux/calories/selectors';
import { createStore } from '../../redux/store';
import { api } from '../../services/api';
import DailyCaloriesForm from './daily-calories-form';

const renderForm = () => {
  const store = createStore();
  render(
    <Provider store={store}>
      <MemoryRouter>
        <DailyCaloriesForm />
      </MemoryRouter>
    </Provider>
  );
  return store;
};

const fill = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const fillAll = () => {
  fill('Height *', '170');
  fill('Age *', '30');
  fill('Current weight *', '70,5');
  fill('Desired weight *', '60');
  fireEvent.click(screen.getByLabelText('3'));
  fireEvent.click(screen.getByLabelText('Female'));
};

const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Start losing weight' }));

beforeEach(() => localStorage.clear());

test('shows an error for every empty field and sends nothing', () => {
  const post = vi.spyOn(api, 'post');
  renderForm();
  submit();

  expect(screen.getByText('Enter your height')).toBeTruthy();
  expect(screen.getByText('Enter your age')).toBeTruthy();
  expect(screen.getByText('Enter your current weight')).toBeTruthy();
  expect(screen.getByText('Enter your desired weight')).toBeTruthy();
  expect(screen.getByText('Choose your gender')).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByLabelText('Height *'));
  expect(post).not.toHaveBeenCalled();
});

test('explains what is wrong with a value', () => {
  const post = vi.spyOn(api, 'post');
  renderForm();
  fillAll();
  fill('Height *', 'tall');
  fill('Age *', '30.5');
  fill('Current weight *', '10');
  submit();

  expect(screen.getByText('Enter a number')).toBeTruthy();
  expect(screen.getByText('Enter a whole number')).toBeTruthy();
  expect(screen.getByText('Enter a number from 20 to 500 kg')).toBeTruthy();
  expect(post).not.toHaveBeenCalled();
});

test('calculates the daily rate and opens the result', async () => {
  const data = { dailyRate: 1351.5, notAllowedProducts: ['flour'] };
  const post = vi.spyOn(api, 'post').mockResolvedValue({ data });
  const store = renderForm();
  fillAll();
  submit();

  expect(await screen.findByRole('dialog', { name: 'Your daily calorie intake' })).toBeTruthy();
  expect(screen.getByText('1352')).toBeTruthy();
  expect(screen.getByRole('listitem').textContent).toBe('flour');
  const link = screen.getByRole('link', { name: 'Start losing weight' });
  expect(link.getAttribute('href')).toBe('/registration');
  expect(post).toHaveBeenCalledWith('/calories', {
    gender: 'female',
    height: 170,
    age: 30,
    currentWeight: 70.5,
    desiredWeight: 60,
    bloodType: 3,
  });
  expect(selectDailyRate(store.getState())).toBe(1351.5);
  expect(selectNotAllowedProducts(store.getState())).toEqual(['flour']);
});

test('shows a message when the server does not answer', async () => {
  vi.spyOn(api, 'post').mockRejectedValue(new Error('Network Error'));
  renderForm();
  fillAll();
  submit();

  expect((await screen.findByRole('alert')).textContent).toMatch(/could not calculate/i);
  expect(screen.queryByRole('dialog')).toBeNull();
});
