import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

const DEFAULT_ERROR_MESSAGE = 'Could not calculate your daily rate. Please try again.';

const createRateRequest = (type, url) =>
  createAsyncThunk(type, async (formData, { rejectWithValue }) => {
    try {
      const { data } = await api.post(url, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
    }
  });

// For guests. Nothing is saved on the server.
export const getDailyRate = createRateRequest('calories/getDailyRate', '/calories');

// For logged in users. The server also saves the result to the account.
export const saveDailyRate = createRateRequest('calories/saveDailyRate', '/calories/private');

// Loads the last saved result, for example after a page reload.
export const getSavedDailyRate = createAsyncThunk(
  'calories/getSavedDailyRate',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/calories/private');
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ?? 'Could not load your daily rate. Please try again.'
      );
    }
  },
  { condition: (_, { getState }) => getState().calories.dailyRate === null }
);
