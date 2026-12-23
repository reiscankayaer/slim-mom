import FruitBackground from '../../components/fruit-background/fruit-background';
import RegistrationForm from '../../components/registration-form/registration-form';
import styles from './registration-page.module.css';

const RegistrationPage = () => {
  return (
    <main className={styles.page}>
      <FruitBackground />
      <RegistrationForm />
    </main>
  );
};

export default RegistrationPage;
