import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { validateLogin } from '../../helpers/auth-validation';
import { logIn } from '../../redux/auth/operations';
import AuthForm from '../auth-form/auth-form';

const LoginForm = () => {
  const dispatch = useDispatch();
  // Set by the registration form after a new account is created.
  const registeredEmail = useLocation().state?.registeredEmail;

  const fields = [
    {
      name: 'email',
      label: 'Email *',
      type: 'email',
      autoComplete: 'email',
      defaultValue: registeredEmail,
    },
    { name: 'password', label: 'Password *', type: 'password', autoComplete: 'current-password' },
  ];

  // PublicRoute opens the diary as soon as the user is logged in.
  const handleSubmit = values => dispatch(logIn(values)).unwrap();

  return (
    <AuthForm
      title="Log in"
      notice={registeredEmail && 'Your account is ready. Please log in.'}
      fields={fields}
      validate={validateLogin}
      onSubmit={handleSubmit}
      submitLabel="Log in"
      link={{ to: ROUTES.REGISTRATION, label: 'Register' }}
    />
  );
};

export default LoginForm;
