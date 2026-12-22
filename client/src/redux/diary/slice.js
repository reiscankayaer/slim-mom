import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  date: null,
  products: [],
  error: null,
};

const diarySlice = createSlice({
  name: 'diary',
  initialState,
  reducers: {},
});

export const diaryReducer = diarySlice.reducer;
