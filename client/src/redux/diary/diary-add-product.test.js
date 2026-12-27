import { describe, expect, it, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { api } from '../../services/api';
import { addProduct } from './operations';
import { diaryReducer, setDate } from './slice';

vi.mock('../../services/api', () => ({ api: { post: vi.fn() } }));
const date = '2026-12-27';
const payload = { productId: 'apple', date, weight: 150 };
const entry = { ...payload, _id: 'entry', title: 'Apple', calories: 70.5 };
const makeStore = () => configureStore({ reducer: { diary: diaryReducer } });

describe('G7 addProduct', () => {
  it('posts the selected product and stores the returned entry', async () => {
    const store = makeStore();
    store.dispatch(setDate(date));
    api.post.mockResolvedValueOnce({ data: { entry } });
    await store.dispatch(addProduct(payload)).unwrap();
    expect(api.post).toHaveBeenCalledWith('/diary', payload);
    expect(store.getState().diary.products).toEqual([entry]);
  });
  it('does not append an entry to another date', async () => {
    const store = makeStore();
    store.dispatch(setDate('2026-12-26'));
    api.post.mockResolvedValueOnce({ data: { entry } });
    await store.dispatch(addProduct(payload));
    expect(store.getState().diary.products).toEqual([]);
  });
  it('preserves the server error without adding a product', async () => {
    const store = makeStore();
    store.dispatch(setDate(date));
    api.post.mockRejectedValueOnce({
      response: { data: { message: 'Unavailable' } },
    });
    await expect(store.dispatch(addProduct(payload)).unwrap()).rejects.toBe(
      'Unavailable'
    );
    expect(store.getState().diary.error).toBe('Unavailable');
    expect(store.getState().diary.products).toEqual([]);
  });
});
