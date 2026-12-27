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

// TODO G8: getDay, deleteProduct
