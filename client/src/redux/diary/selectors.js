import { createSelector } from '@reduxjs/toolkit';

export const selectDiaryDate = (state) => state.diary.date;
export const selectDiaryProducts = (state) => state.diary.products;
export const selectDiaryError = (state) => state.diary.error;
export const selectDiaryLoadError = (state) => state.diary.loadError;
export const selectDiaryLoading = (state) => state.diary.loading;
export const selectDiaryRevision = (state) => state.diary.revision;
export const selectDiaryDeleting = (state) => state.diary.deleting;
// K8: consumed calories for the selected date, updated after add/delete.
export const selectDiaryTotalCalories = createSelector(
  [selectDiaryProducts],
  (products) => products.reduce((total, entry) => total + entry.calories, 0)
);
export const selectDiaryDeleteError = (state) => state.diary.deleteError;
