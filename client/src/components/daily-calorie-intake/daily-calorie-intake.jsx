import { useSelector } from 'react-redux';
import { ROUTES } from '../../constants/routes';
import { selectDailyRate, selectNotAllowedProducts } from '../../redux/calories/selectors';
import Button from '../button/button';
import styles from './daily-calorie-intake.module.css';

const DailyCalorieIntake = () => {
  const dailyRate = useSelector(selectDailyRate);
  const notAllowedProducts = useSelector(selectNotAllowedProducts);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Your recommended daily calorie intake is</h2>
      <p className={styles.rate}>
        {Math.round(dailyRate)} <span className={styles.unit}>kcal</span>
      </p>
      <div className={styles.products}>
        <h3 className={styles.subtitle}>Foods you should not eat</h3>
        <ol className={styles.list}>
          {notAllowedProducts.map(product => (
            <li key={product} className={styles.item}>
              {product}
            </li>
          ))}
        </ol>
      </div>
      <Button to={ROUTES.REGISTRATION}>Start losing weight</Button>
    </div>
  );
};

export default DailyCalorieIntake;
