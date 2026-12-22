import { combineReducers, configureStore, isAnyOf } from '@reduxjs/toolkit';
import { logOut } from './auth/operations';
import { connectSession, loadAuthState } from './auth/session';
import { authReducer, sessionExpired } from './auth/slice';
import { loaderReducer } from './loader/slice';
import { caloriesReducer } from './calories/slice';
import { diaryReducer } from './diary/slice';

const appReducer = combineReducers({
  auth: authReducer,
  loader: loaderReducer,
  calories: caloriesReducer,
  diary: diaryReducer,
});

const isSessionEnd = isAnyOf(logOut.fulfilled, logOut.rejected, sessionExpired);

// Clears every slice when the session ends, so the next user never sees old data.
const rootReducer = (state, action) => appReducer(isSessionEnd(action) ? undefined : state, action);

export const createStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: { auth: loadAuthState() },
  });
  connectSession(store);
  return store;
};

export const store = createStore();
