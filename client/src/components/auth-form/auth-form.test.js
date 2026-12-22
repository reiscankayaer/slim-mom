import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { createStore } from '../../redux/store';
import { api } from '../../services/api';
import App from '../app/app';

const renderAt = path =>
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

const fill = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const submit = name => fireEvent.click(screen.getByRole('button', { name }));

beforeEach(() => localStorage.clear());
afterEach(() => jest.restoreAllMocks());

test('shows an error for every empty field and sends nothing', async () => {
  const post = jest.spyOn(api, 'post');
  renderAt('/registration');
  await screen.findByRole('heading', { name: 'Register' });
  submit('Register');

  expect(screen.getByText('Enter your name')).toBeTruthy();
  expect(screen.getByText('Enter your email')).toBeTruthy();
  expect(screen.getByText('Enter a password')).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByLabelText('Name *'));
  expect(post).not.toHaveBeenCalled();
});

test('opens the login page with the email filled in after registration', async () => {
  const post = jest.spyOn(api, 'post').mockResolvedValue({ data: { user: {} } });
  renderAt('/registration');
  await screen.findByRole('heading', { name: 'Register' });
  fill('Name *', ' Ada ');
  fill('Email *', 'ada@example.com');
  fill('Password *', ' secret 1 ');
  submit('Register');

  await screen.findByRole('heading', { name: 'Log in' });
  expect(screen.getByLabelText('Email *').value).toBe('ada@example.com');
  expect(post).toHaveBeenCalledWith('/auth/register', {
    name: 'Ada',
    email: 'ada@example.com',
    password: ' secret 1 ',
  });
});

test('shows the server message when the login is refused', async () => {
  const message = 'Email or password is wrong';
  jest.spyOn(api, 'post').mockRejectedValue({ response: { status: 401, data: { message } } });
  renderAt('/login');
  await screen.findByRole('heading', { name: 'Log in' });
  fill('Email *', 'ada@example.com');
  fill('Password *', 'wrong');
  submit('Log in');

  expect((await screen.findByRole('alert')).textContent).toBe(message);
  expect(screen.getByRole('button', { name: 'Log in' }).disabled).toBe(false);
});

test('leaves the login page after a login', async () => {
  const data = { accessToken: 'token', user: { name: 'Ada', email: 'ada@example.com' } };
  jest.spyOn(api, 'post').mockResolvedValue({ data });
  renderAt('/login');
  await screen.findByRole('heading', { name: 'Log in' });
  fill('Email *', 'ada@example.com');
  fill('Password *', 'secret-1');
  submit('Log in');

  await waitFor(() => expect(screen.queryByRole('heading', { name: 'Log in' })).toBeNull());
});
