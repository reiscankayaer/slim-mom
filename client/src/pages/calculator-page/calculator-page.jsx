import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CalculatorCalorieForm from '../../components/calculator-calorie-form/calculator-calorie-form';
import RightSideBar from '../../components/right-side-bar/right-side-bar';
import { toDateKey } from '../../helpers/date';
import { getDay } from '../../redux/diary/operations';
import { selectDiaryDate } from '../../redux/diary/selectors';
import { setDate } from '../../redux/diary/slice';
import styles from './calculator-page.module.css';

const CalculatorPage = () => {
  const dispatch = useDispatch();
  const date = useSelector(selectDiaryDate);

  // The side bar needs the products of the day. On the diary page the list loads them.
  useEffect(() => {
    if (!date) {
      dispatch(setDate(toDateKey(new Date())));
      return;
    }
    const request = dispatch(getDay(date));
    return () => request.abort();
  }, [dispatch, date]);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <CalculatorCalorieForm />
      </div>
      <div className={styles.sidebar}>
        <RightSideBar />
      </div>
    </main>
  );
};

export default CalculatorPage;
