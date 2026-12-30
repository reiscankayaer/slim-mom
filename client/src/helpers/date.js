// The API and the store keep a day as YYYY-MM-DD.
export const toDateKey = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// 2026-08-13 becomes 13.08.2026, as in the design.
export const formatDateKey = dateKey => dateKey.split('-').reverse().join('.');
