import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { selectIsLoggedIn, selectIsRefreshing } from '../../redux/auth/selectors';

// Lets the team open private pages before the login page (L6) is ready. Never active in a production build.
const SKIP_AUTH =
  process.env.NODE_ENV === 'development' && process.env.REACT_APP_SKIP_AUTH === 'true';

const PrivateRoute = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);

  if (SKIP_AUTH) return <Outlet />;
  if (isRefreshing) return null;
  return isLoggedIn ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
};

export default PrivateRoute;
