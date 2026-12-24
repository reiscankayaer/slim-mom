import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { createStore } from '../../redux/store';
import { api } from '../../services/api';
import App from '../app/app';

const SESSION = {
  user: { name: 'Ada', email: 'ada@example.com' },
  accessToken: 'token',
  refreshToken: 'refresh',
};

const renderAt = path =>
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

const logInBefore = () => localStorage.setItem('slim-mom-session', JSON.stringify(SESSION));

beforeEach(() => localStorage.clear());

test('shows a guest the login and registration links only', async () => {
  renderAt('/login');
  await screen.findByRole('heading', { name: 'Log in' });

  const header = screen.getByRole('banner');
  expect(header).toHaveTextContent('Log inRegistration');
  expect(header).not.toHaveTextContent('Exit');
  expect(screen.queryByRole('button', { name: 'Open menu' })).toBeNull();
});

test('shows a user their name and the private links', () => {
  logInBefore();
  renderAt('/diary');

  expect(screen.getByText('Ada')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Diary' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Calculator' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Registration' })).toBeNull();
  expect(screen.getByRole('link', { name: 'SlimMom' })).toHaveAttribute('href', '/diary');
});

test('closes the menu on Escape and after a link is clicked', async () => {
  logInBefore();
  renderAt('/diary');
  const openMenu = () => fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

  openMenu();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus();

  openMenu();
  fireEvent.click(screen.getByRole('link', { name: 'Calculator' }));
  expect(await screen.findByRole('button', { name: 'Open menu' })).toBeInTheDocument();
});

test('logs the user out even if the request fails', async () => {
  const post = vi.spyOn(api, 'post').mockRejectedValue(new Error('Network Error'));
  logInBefore();
  renderAt('/diary');
  fireEvent.click(screen.getByRole('button', { name: 'Exit' }));

  expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument();
  expect(post).toHaveBeenCalledWith('/auth/logout');
  expect(screen.queryByText('Ada')).toBeNull();
  expect(localStorage.getItem('slim-mom-session')).toBeNull();
});
