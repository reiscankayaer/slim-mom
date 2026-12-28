import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

export const addProduct = createAsyncThunk(
  'diary/addProduct',
  async (product, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/diary', product);
      return data.entry;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ??
          'Could not add product. Please try again.'
      );
    }
  }
);

export const getDay = createAsyncThunk(
  'diary/getDay',
  async (date, { signal, rejectWithValue }) => {
    try {
      const { data } = await api.get(`/diary/${date}`, { signal });
      return data.entries;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ??
          'Could not load diary. Please try again.'
      );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'diary/deleteProduct',
  async ({ entryId, date }, { rejectWithValue }) => {
    try {
      await api.delete(`/diary/${entryId}`);
      return { entryId, date };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ??
          'Could not delete product. Please try again.'
      );
    }
  },
  {
    condition: ({ entryId }, { getState }) =>
      !getState().diary.deleting[entryId],
  }
);
