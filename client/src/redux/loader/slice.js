import {
  createSlice,
  isPending,
  isFulfilled,
  isRejected,
} from '@reduxjs/toolkit';

const initialState = { pendingRequests: [] };

const loaderSlice = createSlice({
  name: 'loader',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPending, (state, action) => {
        const { requestId } = action.meta;
        if (!state.pendingRequests.includes(requestId)) {
          state.pendingRequests.push(requestId);
        }
      })
      .addMatcher(
        (action) => isFulfilled(action) || isRejected(action),
        (state, action) => {
          state.pendingRequests = state.pendingRequests.filter(
            (requestId) => requestId !== action.meta.requestId
          );
        }
      );
  },
});

export const loaderReducer = loaderSlice.reducer;
