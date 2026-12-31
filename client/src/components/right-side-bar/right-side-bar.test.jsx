import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { logIn } from '../../redux/auth/operations';
import { getDailyRate } from '../../redux/calories/operations';
import { selectDailyRate } from '../../redux/calories/selectors';
import { addProduct, deleteProduct } from '../../redux/diary/operations';
import { setDate } from '../../redux/diary/slice';
import { createStore } from '../../redux/store';
import { api } from '../../services/api';
import RightSideBar from './right-side-bar';

const DATE = '2026-08-13';

const renderSideBar = () => {
  const store = createStore();
  store.dispatch(setDate(DATE));
  render(
    <Provider store={store}>
      <RightSideBar />
    </Provider>
  );
  return store;
};

const valueOf = label => screen.getByText(label).nextElementSibling.textContent;

beforeEach(() => localStorage.clear());

test('shows the saved rate and follows the products of the day', async () => {
  const get = vi
    .spyOn(api, 'get')
    .mockResolvedValue({ data: { dailyRate: 1351.5, notAllowedProducts: ['flour', 'dairy'] } });
  const store = renderSideBar();

  expect(screen.getByText('Summary for 13.08.2026')).toBeTruthy();
  expect(await screen.findByText('flour')).toBeTruthy();
  expect(get).toHaveBeenCalledWith('/calories/private');
  expect(valueOf('Daily rate')).toBe('1352 kcal');
  expect(valueOf('Left')).toBe('1352 kcal');

  const entry = { _id: '1', date: DATE, title: 'Bread', weight: 100, calories: 338 };
  act(() => store.dispatch(addProduct.fulfilled(entry, 'add', {})));
  expect(valueOf('Consumed')).toBe('338 kcal');
  expect(valueOf('Left')).toBe('1014 kcal');
  expect(valueOf('n% of normal')).toBe('25 %');

  const removed = { entryId: '1', date: DATE };
  act(() => store.dispatch(deleteProduct.fulfilled(removed, 'delete', removed)));
  expect(valueOf('Consumed')).toBe('000 kcal');
  expect(valueOf('n% of normal')).toBe('0 %');
});

test('does not go below zero when the user eats more than the daily rate', async () => {
  vi.spyOn(api, 'get').mockResolvedValue({ data: { dailyRate: 1000, notAllowedProducts: [] } });
  const store = renderSideBar();
  await screen.findAllByText('1000 kcal');

  const entry = { _id: '1', date: DATE, title: 'Cake', weight: 500, calories: 1500 };
  act(() => store.dispatch(addProduct.fulfilled(entry, 'add', {})));
  expect(valueOf('Left')).toBe('000 kcal');
  expect(valueOf('n% of normal')).toBe('150 %');
});

test('shows the empty state before the first calculation', async () => {
  vi.spyOn(api, 'get').mockResolvedValue({ data: { dailyRate: null, notAllowedProducts: [] } });
  renderSideBar();

  expect(await screen.findByText('Your diet will be displayed here')).toBeTruthy();
  expect(valueOf('Daily rate')).toBe('000 kcal');
});

test('shows a message when the saved rate can not be loaded', async () => {
  vi.spyOn(api, 'get').mockRejectedValue(new Error('Network Error'));
  renderSideBar();

  expect((await screen.findByRole('alert')).textContent).toMatch(/could not load/i);
});

test('forgets the result of a guest after the login', () => {
  const store = createStore();
  store.dispatch(getDailyRate.fulfilled({ dailyRate: 1500, notAllowedProducts: [] }, 'rate', {}));
  expect(selectDailyRate(store.getState())).toBe(1500);

  const session = { user: { name: 'Ada' }, accessToken: 'token', refreshToken: 'refresh' };
  store.dispatch(logIn.fulfilled(session, 'login', {}));
  expect(selectDailyRate(store.getState())).toBeNull();
});
