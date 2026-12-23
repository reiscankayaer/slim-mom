import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { validateRegistration } from '../../helpers/auth-validation';
import { register } from '../../redux/auth/operations';
import AuthForm from '../auth-form/auth-form';

const FIELDS = [
  { name: 'name', label: 'Name *', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email *', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password *', type: 'password', autoComplete: 'new-password' },
];

const RegistrationForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async values => {
    await dispatch(register(values)).unwrap();
    navigate(ROUTES.LOGIN, { state: { registeredEmail: values.email } });
  };

  return (
    <AuthForm
      title="Register"
      fields={FIELDS}
      validate={validateRegistration}
      onSubmit={handleSubmit}
      submitLabel="Register"
      link={{ to: ROUTES.LOGIN, label: 'Log in' }}
    />
  );
};

export default RegistrationForm;
