import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { store } from '../../redux/store';
import App from './app';

const renderAt = path =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

test('shows the main page', async () => {
  renderAt('/');
  expect(await screen.findByText(/calculate your daily calorie/i)).toBeTruthy();
});

test('sends a guest from the diary to login', async () => {
  renderAt('/diary');
  expect(await screen.findByRole('heading', { name: 'Log in' })).toBeTruthy();
});
