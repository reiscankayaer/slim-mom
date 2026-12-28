import { createSlice } from '@reduxjs/toolkit';
import { addProduct, deleteProduct, getDay } from './operations';

const initialState = {
  date: null,
  products: [],
  error: null,
  loadError: null,
  deleteError: null,
  loading: false,
  requestId: null,
  revision: 0,
  deleting: {},
};

const diarySlice = createSlice({
  name: 'diary',
  initialState,
  reducers: {
    setDate(state, action) {
      if (state.date !== action.payload) {
        state.date = action.payload;
        state.products = [];
        state.error = null;
        state.loadError = null;
        state.deleteError = null;
        state.loading = false;
        state.requestId = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDay.pending, (state, action) => {
        if (state.date !== action.meta.arg) return;
        state.requestId = action.meta.requestId;
        state.loading = true;
        state.loadError = null;
      })
      .addCase(getDay.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.products = action.payload;
        state.loading = false;
        state.requestId = null;
      })
      .addCase(getDay.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.loading = false;
        state.requestId = null;
        if (!action.meta.aborted)
          state.loadError = action.payload ?? action.error.message;
      })
      .addCase(addProduct.pending, (state) => {
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        if (state.date === action.payload.date) {
          if (!state.products.some((entry) => entry._id === action.payload._id))
            state.products.push(action.payload);
          state.revision += 1;
          state.requestId = null;
          state.loading = false;
        }
      })
      .addCase(addProduct.rejected, (state, action) => {
        if (state.date === action.meta.arg.date)
          state.error = action.payload ?? action.error.message;
      })
      .addCase(deleteProduct.pending, (state, action) => {
        state.deleting[action.meta.arg.entryId] = true;
        state.deleteError = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const { entryId, date } = action.payload;
        delete state.deleting[entryId];
        if (state.date !== date) return;
        state.products = state.products.filter(
          (entry) => entry._id !== entryId
        );
        state.revision += 1;
        state.requestId = null;
        state.loading = false;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        delete state.deleting[action.meta.arg.entryId];
        if (state.date === action.meta.arg.date)
          state.deleteError = action.payload ?? action.error.message;
      });
  },
});

export const { setDate } = diarySlice.actions;
export const diaryReducer = diarySlice.reducer;
