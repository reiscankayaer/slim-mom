import FruitBackground from '../../components/fruit-background/fruit-background';
import LoginForm from '../../components/login-form/login-form';
import styles from './login-page.module.css';

const LoginPage = () => {
  return (
    <main className={styles.page}>
      <FruitBackground />
      <LoginForm />
    </main>
  );
};

export default LoginPage;
