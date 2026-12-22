import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  dailyRate: null,
  notAllowedProducts: [],
  error: null,
};

const caloriesSlice = createSlice({
  name: 'calories',
  initialState,
  reducers: {},
});

export const caloriesReducer = caloriesSlice.reducer;
