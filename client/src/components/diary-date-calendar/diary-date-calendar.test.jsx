import { render, screen, fireEvent } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { diaryReducer, setDate } from '../../redux/diary/slice';
import DiaryDateCalendar from './diary-date-calendar';

const renderCalendar = (date) => {
  const store = configureStore({ reducer: { diary: diaryReducer } });
  if (date) store.dispatch(setDate(date));
  render(
    <Provider store={store}>
      <DiaryDateCalendar />
    </Provider>
  );
  return store;
};

describe('DiaryDateCalendar', () => {
  it('initializes the selected date', () => {
    const store = renderCalendar();
    const date = store.getState().diary.date;
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(screen.getByRole('heading').textContent).toBe(
      date.split('-').reverse().join('.')
    );
  });

  it('opens the calendar and updates the selected date', () => {
    const store = renderCalendar('2026-12-24');
    fireEvent.click(screen.getByRole('button', { name: /choose date/i }));
    const day = screen.getByRole('gridcell', {
      name: /choose.*december 23rd/i,
    });
    fireEvent.click(day);
    expect(store.getState().diary.date).toBe('2026-12-23');
    expect(screen.getByRole('heading').textContent).toBe('23.12.2026');
  });
});
