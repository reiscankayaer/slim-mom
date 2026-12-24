import { api, clearAuthToken, setAuthToken } from '../../services/api';
import { selectAccessToken, selectRefreshToken, selectUser } from './selectors';
import { initialState, sessionExpired, tokenRefreshed } from './slice';

const STORAGE_KEY = 'slim-mom-session';
const BAD_REQUEST = 400;
const UNAUTHORIZED = 401;

// Reads the saved login, so the user stays logged in after a page reload.
export const loadAuthState = () => {
  try {
    const { user, accessToken, refreshToken } =
      JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    if (!user || !accessToken || !refreshToken) return initialState;
    return { ...initialState, user, accessToken, refreshToken, isLoggedIn: true };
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
const syncToken = store => {
  let savedToken = selectAccessToken(store.getState());
  if (savedToken) setAuthToken(savedToken);

  store.subscribe(() => {
    const state = store.getState();
    const accessToken = selectAccessToken(state);
    if (accessToken === savedToken) return;

    savedToken = accessToken;
    if (accessToken) setAuthToken(accessToken);
    else clearAuthToken();
    saveSession(
      accessToken && {
        user: selectUser(state),
        accessToken,
        refreshToken: selectRefreshToken(state),
      }
    );
  });
};

// Gets a new access token when the old one expires, then sends the failed request again.
const refreshExpiredToken = store => {
  const getAccessToken = () => selectAccessToken(store.getState());
  const getRefreshToken = () => selectRefreshToken(store.getState());
  let replacedToken = null;
  let refreshing = null;

  const requestNewToken = async () => {
    const oldToken = getAccessToken();
    const refreshToken = getRefreshToken();
    try {
      const { data } = await api.post(
        '/auth/refresh',
        { refreshToken },
        { headers: { Authorization: false } }
      );
      // The user can log out while the request is on its way.
      if (getRefreshToken() !== refreshToken) return false;
      replacedToken = oldToken;
      store.dispatch(tokenRefreshed(data.accessToken));
      return true;
    } catch (error) {
      // Without an answer from the server, for example offline, the session is kept.
      const isRefused = [BAD_REQUEST, UNAUTHORIZED].includes(error.response?.status);
      if (isRefused && getRefreshToken() === refreshToken) store.dispatch(sessionExpired());
      return false;
    }
  };

  // Several requests can fail at once. They all wait for the same new token.
  const refreshOnce = () => {
    refreshing ??= requestNewToken().finally(() => {
      refreshing = null;
    });
    return refreshing;
  };

  api.interceptors.response.use(undefined, async error => {
    const { config, response } = error;
    const currentToken = getAccessToken();
    if (response?.status !== UNAUTHORIZED || !currentToken) throw error;

    const usedToken = config.headers.Authorization;
    const isCurrent = usedToken === `Bearer ${currentToken}`;
    // Any other token is from an earlier login and must not touch this session.
    const isReplaced = replacedToken && usedToken === `Bearer ${replacedToken}`;
    if (!isCurrent && !isReplaced) throw error;

    if (isCurrent && config.isRetry) {
      store.dispatch(sessionExpired());
      throw error;
    }
    if (isCurrent && !(await refreshOnce())) throw error;

    config.headers.Authorization = `Bearer ${getAccessToken()}`;
    return api({ ...config, isRetry: true });
  });
};

export const connectSession = store => {
  syncToken(store);
  refreshExpiredToken(store);
};
