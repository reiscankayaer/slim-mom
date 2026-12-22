import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './auth/slice';
import { loaderReducer } from './loader/slice';
import { caloriesReducer } from './calories/slice';
import { diaryReducer } from './diary/slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    loader: loaderReducer,
    calories: caloriesReducer,
    diary: diaryReducer,
  },
});
