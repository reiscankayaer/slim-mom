import { api, clearAuthToken, setAuthToken } from '../../services/api';
import { selectAccessToken, selectUser } from './selectors';
import { initialState, sessionExpired } from './slice';

const STORAGE_KEY = 'slim-mom-session';
const UNAUTHORIZED = 401;

// Reads the saved login, so the user stays logged in after a page reload.
export const loadAuthState = () => {
  try {
    const { user, accessToken } = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    if (!user || !accessToken) return initialState;
    return { ...initialState, user, accessToken, isLoggedIn: true };
  } catch {
    return initialState;
  }
};

const saveSession = session => {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked. The login then lasts until the page is reloaded.
  }
};

// Keeps the API client and localStorage in step with the token in the store.
export const connectSession = store => {
  let currentToken = selectAccessToken(store.getState());
  if (currentToken) setAuthToken(currentToken);

  store.subscribe(() => {
    const state = store.getState();
    const accessToken = selectAccessToken(state);
    if (accessToken === currentToken) return;

    currentToken = accessToken;
    if (accessToken) setAuthToken(accessToken);
    else clearAuthToken();
    saveSession(accessToken && { user: selectUser(state), accessToken });
  });

  api.interceptors.response.use(undefined, error => {
    // An answer to an old token must not log out a user who has just logged in again.
    const isCurrentToken =
      currentToken && error.config?.headers?.Authorization === `Bearer ${currentToken}`;
    if (error.response?.status === UNAUTHORIZED && isCurrentToken) {
      store.dispatch(sessionExpired());
    }
    return Promise.reject(error);
  });
};
