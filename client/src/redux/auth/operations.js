import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Please try again.';

const getErrorMessage = error => error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;

// Creates the account only. The user logs in on the next page.
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const logIn = createAsyncThunk('auth/logIn', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// The store clears the user even if this request fails, see store.js.
export const logOut = createAsyncThunk('auth/logOut', async (_, { rejectWithValue }) => {
  try {
    await api.post('/auth/logout');
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// TODO L8: refreshUser
