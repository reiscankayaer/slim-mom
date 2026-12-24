import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { logIn, register } from './operations';

export const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoggedIn: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // The whole store is cleared on this action, see store.js.
    sessionExpired: () => initialState,
    tokenRefreshed: (state, { payload }) => {
      state.accessToken = payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(logIn.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.accessToken = payload.accessToken;
        state.refreshToken = payload.refreshToken;
        state.isLoggedIn = true;
      })
      .addMatcher(isAnyOf(register.pending, logIn.pending), state => {
        state.error = null;
      })
      .addMatcher(isAnyOf(register.rejected, logIn.rejected), (state, { payload }) => {
        state.error = payload;
      });
  },
});

export const { sessionExpired, tokenRefreshed } = authSlice.actions;
export const authReducer = authSlice.reducer;
