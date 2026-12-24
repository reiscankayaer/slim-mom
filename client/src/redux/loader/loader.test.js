import { createAsyncThunk } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import { loaderReducer } from './slice';
import { selectIsLoading } from './selectors';

const request = createAsyncThunk('test/request', async () => null);
const loading = (loader) => selectIsLoading({ loader });

describe('loader reducer', () => {
  it('starts idle', () => {
    expect(loading(loaderReducer(undefined, { type: 'init' }))).toBe(false);
  });

  it('tracks overlapping requests until both settle', () => {
    let state = loaderReducer(undefined, request.pending('a'));
    state = loaderReducer(state, request.pending('b'));
    expect(loading(state)).toBe(true);
    state = loaderReducer(state, request.fulfilled(null, 'a'));
    expect(loading(state)).toBe(true);
    state = loaderReducer(state, request.rejected(new Error('failed'), 'b'));
    expect(loading(state)).toBe(false);
  });

  it('ignores completion of an untracked request', () => {
    let state = loaderReducer(undefined, request.pending('a'));
    state = loaderReducer(state, request.fulfilled(null, 'old'));
    expect(loading(state)).toBe(true);
  });
});
