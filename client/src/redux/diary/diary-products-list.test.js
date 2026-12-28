import { describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { api } from '../../services/api';
import { getDay, deleteProduct, addProduct } from './operations';
import { diaryReducer, setDate } from './slice';
import { selectDiaryTotalCalories } from './selectors';
vi.mock('../../services/api', () => ({
  api: { get: vi.fn(), delete: vi.fn(), post: vi.fn() },
}));
const date = '2026-12-28';
const entry = {
  _id: 'entry',
  date,
  title: 'Apple',
  weight: 150,
  calories: 70.5,
};
const makeStore = () => {
  const store = configureStore({ reducer: { diary: diaryReducer } });
  store.dispatch(setDate(date));
  return store;
};
const load = async (store) => {
  api.get.mockResolvedValueOnce({ data: { entries: [entry] } });
  await store.dispatch(getDay(date)).unwrap();
};
describe('G8 diary list', () => {
  it('loads selected date and calculates calories', async () => {
    const store = makeStore();
    await load(store);
    expect(api.get).toHaveBeenCalledWith(
      `/diary/${date}`,
      expect.objectContaining({ signal: expect.anything() })
    );
    expect(selectDiaryTotalCalories(store.getState())).toBe(70.5);
  });
  it('deletes only after successful API response', async () => {
    const store = makeStore();
    await load(store);
    api.delete.mockResolvedValueOnce({});
    await store.dispatch(deleteProduct({ entryId: entry._id, date })).unwrap();
    expect(api.delete).toHaveBeenCalledWith('/diary/entry');
    expect(store.getState().diary.products).toEqual([]);
    expect(selectDiaryTotalCalories(store.getState())).toBe(0);
  });
  it('keeps entry on failed delete', async () => {
    const store = makeStore();
    await load(store);
    api.delete.mockRejectedValueOnce(new Error('offline'));
    await store.dispatch(deleteProduct({ entryId: entry._id, date }));
    expect(store.getState().diary.products).toEqual([entry]);
    expect(store.getState().diary.deleteError).toBeTruthy();
  });
  it('ignores stale date response', () => {
    const store = makeStore();
    store.dispatch(getDay.pending('old', date));
    store.dispatch(setDate('2026-12-27'));
    store.dispatch(getDay.fulfilled([entry], 'old', date));
    expect(store.getState().diary.products).toEqual([]);
  });
  it('ignores fetch started before add', () => {
    const store = makeStore();
    store.dispatch(getDay.pending('old', date));
    store.dispatch(addProduct.fulfilled(entry, 'add', { date }));
    store.dispatch(getDay.fulfilled([], 'old', date));
    expect(store.getState().diary.products).toEqual([entry]);
  });
  it('ignores fetch started before delete', async () => {
    const store = makeStore();
    await load(store);
    store.dispatch(getDay.pending('old', date));
    store.dispatch(
      deleteProduct.fulfilled({ entryId: entry._id, date }, 'delete', {
        entryId: entry._id,
        date,
      })
    );
    store.dispatch(getDay.fulfilled([entry], 'old', date));
    expect(store.getState().diary.products).toEqual([]);
  });
  it('reports failed load', async () => {
    const store = makeStore();
    api.get.mockRejectedValueOnce(new Error('offline'));
    await store.dispatch(getDay(date));
    expect(store.getState().diary.loadError).toBeTruthy();
    expect(store.getState().diary.loading).toBe(false);
  });
});
