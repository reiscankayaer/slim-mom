import { createSlice } from '@reduxjs/toolkit';
import { addProduct } from './operations';

const initialState = { date: null, products: [], error: null };

const diarySlice = createSlice({
  name: 'diary',
  initialState,
  reducers: {
    setDate(state, action) {
      if (state.date !== action.payload) {
        state.date = action.payload;
        state.products = [];
        state.error = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProduct.pending, (state) => {
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        if (state.date === action.payload.date) {
          state.products.push(action.payload);
        }
      })
      .addCase(addProduct.rejected, (state, action) => {
        if (state.date === action.meta.arg.date) {
          state.error = action.payload ?? action.error.message;
        }
      });
  },
});

export const { setDate } = diarySlice.actions;
export const diaryReducer = diarySlice.reducer;
