import DailyCaloriesForm from '../../components/daily-calories-form/daily-calories-form';
import FruitBackground from '../../components/fruit-background/fruit-background';
import styles from './main-page.module.css';

const MainPage = () => {
  return (
    <main className={styles.page}>
      <FruitBackground />
      <DailyCaloriesForm />
    </main>
  );
};

export default MainPage;
