import DailyCaloriesForm from '../../components/daily-calories-form/daily-calories-form';
import styles from './main-page.module.css';

const MainPage = () => {
  return (
    <main className={styles.page}>
      <h1>Calculate your daily calorie intake right now</h1>
      <DailyCaloriesForm />
    </main>
  );
};

export default MainPage;
