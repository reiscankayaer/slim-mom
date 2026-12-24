import { api } from '../../services/api';
import { createStore } from '../store';
import { logIn, logOut, register } from './operations';
import { selectAuthError, selectIsLoggedIn, selectUser } from './selectors';
import { sessionExpired } from './slice';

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
  answerWith(200, { user, accessToken, refreshToken: 'refresh-1' });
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

test('ends the session when the server refuses to refresh it', async () => {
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

// Accepts only token-2, which it gives in exchange for the refresh token.
const answerAfterRefresh = refreshStatus => {
  api.defaults.adapter = async config => {
    requests.push(config);
    const isRefresh = config.url === '/auth/refresh';
    const isAllowed = config.headers.Authorization === 'Bearer token-2';
    const status = isRefresh ? refreshStatus : isAllowed ? 200 : 401;
    const data = isRefresh ? { accessToken: 'token-2' } : { url: config.url, sent: config.data };
    const response = status && { status, data, config, headers: {} };
    if (status === 200) return response;
    throw Object.assign(new Error(`Status ${status}`), { config, response });
  };
};

test('refreshes an expired token once and repeats the failed requests', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  requests = [];
  answerAfterRefresh(200);

  const [products, diary] = await Promise.all([
    api.get('/products'),
    api.post('/diary', { grams: 100 }),
  ]);
  expect(products.data.url).toBe('/products');
  expect(JSON.parse(diary.data.sent)).toEqual({ grams: 100 });
  const refreshes = requests.filter(({ url }) => url === '/auth/refresh');
  expect(refreshes).toHaveLength(1);
  expect(JSON.parse(refreshes[0].data)).toEqual({ refreshToken: 'refresh-1' });
  expect(JSON.parse(localStorage.getItem('slim-mom-session')).accessToken).toBe('token-2');
});

test('keeps the session when the refresh request gets no answer', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  answerAfterRefresh(undefined);
  await expect(api.get('/products')).rejects.toThrow('Status 401');
  expect(selectIsLoggedIn(store.getState())).toBe(true);
});

test('stays logged out when the user leaves during a refresh', async () => {
  const store = createStore();
  await logInAs(store, 'token-1');
  answerAfterRefresh(200);
  const request = api.get('/products');
  store.dispatch(sessionExpired());
  await expect(request).rejects.toThrow('Status 401');
  expect(selectIsLoggedIn(store.getState())).toBe(false);
  expect(localStorage).toHaveLength(0);
});
