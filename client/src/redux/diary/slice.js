import { createSlice } from '@reduxjs/toolkit';

const initialState = { date: null, products: [], error: null };

const diarySlice = createSlice({
  name: 'diary',
  initialState,
  reducers: {
    setDate(state, action) {
      state.date = action.payload;
    },
  },
});

export const { setDate } = diarySlice.actions;
export const diaryReducer = diarySlice.reducer;
