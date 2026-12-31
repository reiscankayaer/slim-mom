import { createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit';
import { getDailyRate, saveDailyRate } from './operations';

const initialState = {
  dailyRate: null,
  notAllowedProducts: [],
  error: null,
};

const caloriesSlice = createSlice({
  name: 'calories',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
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
