import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getDay, deleteProduct } from '../../redux/diary/operations';
import {
  selectDiaryDate,
  selectDiaryProducts,
  selectDiaryLoading,
  selectDiaryLoadError,
  selectDiaryDeleteError,
  selectDiaryRevision,
  selectDiaryDeleting,
} from '../../redux/diary/selectors';
import DiaryProductsListItem from '../diary-products-list-item/diary-products-list-item';
import styles from './diary-products-list.module.css';

const DiaryProductsList = () => {
  const dispatch = useDispatch();
  const listRef = useRef(null);
  const [hasMore, setHasMore] = useState(false);
  const date = useSelector(selectDiaryDate);
  const products = useSelector(selectDiaryProducts);
  const loading = useSelector(selectDiaryLoading);
  const loadError = useSelector(selectDiaryLoadError);
  const error = useSelector(selectDiaryDeleteError);
  const revision = useSelector(selectDiaryRevision);
  const deleting = useSelector(selectDiaryDeleting);

  useEffect(() => {
    if (!date) return;
    const request = dispatch(getDay(date));
    return () => request.abort();
  }, [dispatch, date, revision]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const updateGradient = () => {
      setHasMore(list.scrollHeight - list.scrollTop - list.clientHeight > 1);
    };

    updateGradient();

    list.addEventListener('scroll', updateGradient);

    const observer = new ResizeObserver(updateGradient);
    observer.observe(list);

    return () => {
      list.removeEventListener('scroll', updateGradient);
      observer.disconnect();
    };
  }, [date, products]);

  return (
    <div className={styles.wrapper} aria-busy={loading}>
      {loadError && (
        <div role="alert" className={styles.message}>
          {loadError}{' '}
          <button type="button" onClick={() => dispatch(getDay(date))}>
            Retry
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className={styles.message}>
          {error}
        </p>
      )}
      {!products.length && !loadError && (
        <p role="status" className={styles.message}>
          {loading || !date ? 'Loading…' : 'No products added for this day.'}
        </p>
      )}
      <div className={styles.listContainer}>
        <ul
          key={date}
          ref={listRef}
          className={styles.list}
          aria-label="Products for selected date"
        >
          {products.map((entry) => (
            <DiaryProductsListItem
              key={entry._id}
              entry={entry}
              deleting={Boolean(deleting[entry._id])}
              onDelete={() =>
                dispatch(deleteProduct({ entryId: entry._id, date }))
              }
            />
          ))}
        </ul>
        {hasMore && <div className={styles.gradient} aria-hidden="true" />}
      </div>
    </div>
  );
};

export default DiaryProductsList;
