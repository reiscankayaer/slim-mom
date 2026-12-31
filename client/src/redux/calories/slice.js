import { createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit';
import { logIn } from '../auth/operations';
import { getDailyRate, getSavedDailyRate, saveDailyRate } from './operations';

const initialState = {
  dailyRate: null,
  notAllowedProducts: [],
  error: null,
  loadError: null,
};

const caloriesSlice = createSlice({
  name: 'calories',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // A result calculated as a guest does not belong to the account.
      .addCase(logIn.fulfilled, () => initialState)
      .addCase(getSavedDailyRate.pending, state => {
        state.loadError = null;
      })
      .addCase(getSavedDailyRate.fulfilled, (state, { payload }) => {
        // A result saved in the meantime is newer than this answer.
        if (state.dailyRate !== null) return;
        state.dailyRate = payload.dailyRate;
        state.notAllowedProducts = payload.notAllowedProducts;
      })
      .addCase(getSavedDailyRate.rejected, (state, { payload }) => {
        state.loadError = payload;
      })
      .addMatcher(isPending(getDailyRate, saveDailyRate), state => {
        state.error = null;
      })
      .addMatcher(isFulfilled(getDailyRate, saveDailyRate), (state, { payload }) => {
        state.dailyRate = payload.dailyRate;
        state.notAllowedProducts = payload.notAllowedProducts;
      })
      .addMatcher(isRejected(getDailyRate, saveDailyRate), (state, { payload }) => {
        state.error = payload;
      });
  },
});

export const caloriesReducer = caloriesSlice.reducer;
