import RegistrationForm from '../../components/registration-form/registration-form';
import styles from './registration-page.module.css';

const RegistrationPage = () => {
  return (
    <main className={styles.page}>
      <h1>Register</h1>
      <RegistrationForm />
    </main>
  );
};

export default RegistrationPage;
