import CalculatorCalorieForm from '../../components/calculator-calorie-form/calculator-calorie-form';
import RightSideBar from '../../components/right-side-bar/right-side-bar';
import styles from './calculator-page.module.css';

const CalculatorPage = () => {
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
