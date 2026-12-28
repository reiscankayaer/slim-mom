import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

const DEFAULT_ERROR_MESSAGE = 'Could not calculate your daily rate. Please try again.';

// For guests. Nothing is saved on the server.
export const getDailyRate = createAsyncThunk(
  'calories/getDailyRate',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/calories', formData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
    }
  }
);

// TODO K7: saveDailyRate
