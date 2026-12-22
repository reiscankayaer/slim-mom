import LoginForm from '../../components/login-form/login-form';
import styles from './login-page.module.css';

const LoginPage = () => {
  return (
    <main className={styles.page}>
      <h1>Log in</h1>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
