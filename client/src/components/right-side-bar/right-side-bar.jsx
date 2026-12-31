import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { formatDateKey, toDateKey } from '../../helpers/date';
import { getSavedDailyRate } from '../../redux/calories/operations';
import {
  selectCaloriesLoadError,
  selectDailyRate,
  selectNotAllowedProducts,
} from '../../redux/calories/selectors';
import { selectDiaryDate, selectDiaryTotalCalories } from '../../redux/diary/selectors';
import styles from './right-side-bar.module.css';

const formatCalories = value => `${value || '000'} kcal`;

const RightSideBar = () => {
  const dispatch = useDispatch();
  const date = useSelector(selectDiaryDate) ?? toDateKey(new Date());
  const dailyRate = Math.round(useSelector(selectDailyRate) ?? 0);
  const consumed = Math.round(useSelector(selectDiaryTotalCalories));
  const notAllowedProducts = useSelector(selectNotAllowedProducts);
  const loadError = useSelector(selectCaloriesLoadError);

  useEffect(() => {
    dispatch(getSavedDailyRate());
  }, [dispatch]);

  const left = Math.max(dailyRate - consumed, 0);
  const percent = dailyRate ? Math.round((consumed / dailyRate) * 100) : 0;

  const summary = [
    { label: 'Left', value: formatCalories(left) },
    { label: 'Consumed', value: formatCalories(consumed) },
    { label: 'Daily rate', value: formatCalories(dailyRate) },
    { label: 'n% of normal', value: `${percent} %` },
  ];

  return (
    <aside className={styles.wrapper} aria-label="Daily summary">
      <section className={styles.section}>
        <h2 className={styles.title}>Summary for {formatDateKey(date)}</h2>
        {loadError && (
          <p className={styles.error} role="alert">
            {loadError}
          </p>
        )}
        <dl className={styles.list}>
          {summary.map(({ label, value }) => (
            <div key={label} className={styles.row}>
              <dt>{label}</dt>
              <dd className={styles.value}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2 className={styles.title}>Food not recommended</h2>
        {notAllowedProducts.length > 0 ? (
          <ul className={styles.list}>
            {notAllowedProducts.map(product => (
              <li key={product} className={styles.product}>
                {product}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.list}>Your diet will be displayed here</p>
        )}
      </section>
    </aside>
  );
};

export default RightSideBar;
