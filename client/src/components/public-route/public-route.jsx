import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { selectIsLoggedIn } from '../../redux/auth/selectors';

const PublicRoute = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  return isLoggedIn ? <Navigate to={ROUTES.DIARY} replace /> : <Outlet />;
};

export default PublicRoute;
