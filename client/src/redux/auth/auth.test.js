import { api } from '../../services/api';
import { createStore } from '../store';
import { logIn, logOut, register } from './operations';
import { selectAuthError, selectIsLoggedIn, selectUser } from './selectors';

const user = { id: '1', name: 'Nic', email: 'nic@example.com' };
const credentials = { email: user.email, password: 'password1' };
const defaultAdapter = api.defaults.adapter;
let requests;

// Answers every request without a server.
const answerWith = (status, data) => {
  api.defaults.adapter = async config => {
    requests.push(config);
    const response = { status, data, config, headers: {} };
    if (status < 400) return response;
    throw Object.assign(new Error(`Status ${status}`), { config, response });
  };
};

const logInAs = async (store, accessToken) => {
  answerWith(200, { user, accessToken });
  await store.dispatch(logIn(credentials));
};

beforeEach(() => {
  localStorage.clear();
  requests = [];
});

afterEach(() => {
  api.interceptors.response.clear();
  api.defaults.adapter = defaultAdapter;
  delete api.defaults.headers.common.Authorization;
});

test('logs in, sends the token and survives a reload', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  expect(selectUser(store.getState())).toEqual(user);

  await api.get('/products');
  expect(requests[1].headers.Authorization).toBe('Bearer token-1');
  expect(selectIsLoggedIn(createStore().getState())).toBe(true);
});

test('keeps the server message when login fails', async () => {
  const store = createStore();
  answerWith(401, { message: 'Email or password is wrong' });
  await store.dispatch(logIn(credentials));
  expect(selectAuthError(store.getState())).toBe('Email or password is wrong');
  expect(selectIsLoggedIn(store.getState())).toBe(false);
});

test('does not log in after registration', async () => {
  const store = createStore();
  answerWith(201, { user });
  await store.dispatch(register({ name: user.name, ...credentials }));
  expect(selectIsLoggedIn(store.getState())).toBe(false);
});

test('logs out even if the request fails', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  answerWith(500, {});
  await store.dispatch(logOut());
  expect(selectIsLoggedIn(store.getState())).toBe(false);
  expect(localStorage).toHaveLength(0);
  expect(api.defaults.headers.common.Authorization).toBeUndefined();
});

test('ends the session when the server rejects the current token', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  answerWith(401, { message: 'Not authorized' });
  await expect(api.get('/products')).rejects.toThrow();
  expect(selectIsLoggedIn(store.getState())).toBe(false);
});

test('ignores a late answer to an old token', async () => {
  const store = createStore();
  await logInAs(store, 'token-2');
  answerWith(401, {});
  await expect(
    api.get('/products', { headers: { Authorization: 'Bearer token-1' } })
  ).rejects.toThrow();
  expect(selectIsLoggedIn(store.getState())).toBe(true);
});

test('ignores broken saved data', () => {
  localStorage.setItem('slim-mom-session', '{broken');
  expect(selectIsLoggedIn(createStore().getState())).toBe(false);
});
