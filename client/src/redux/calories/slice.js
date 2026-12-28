import { createSlice } from '@reduxjs/toolkit';
import { getDailyRate } from './operations';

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
      .addCase(getDailyRate.pending, state => {
        state.error = null;
      })
      .addCase(getDailyRate.fulfilled, (state, { payload }) => {
        state.dailyRate = payload.dailyRate;
        state.notAllowedProducts = payload.notAllowedProducts;
      })
      .addCase(getDailyRate.rejected, (state, { payload }) => {
        state.error = payload;
      });
  },
});

export const caloriesReducer = caloriesSlice.reducer;
