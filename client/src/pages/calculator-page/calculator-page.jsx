import CalculatorCalorieForm from '../../components/calculator-calorie-form/calculator-calorie-form';
import RightSideBar from '../../components/right-side-bar/right-side-bar';
import styles from './calculator-page.module.css';

const CalculatorPage = () => {
  return (
    <main className={styles.page}>
      <h1>Calculate your daily calorie intake right now</h1>
      <CalculatorCalorieForm />
      <RightSideBar />
    </main>
  );
};

export default CalculatorPage;
