import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { ROUTES } from '../../constants/routes';
import PrivateRoute from '../private-route/private-route';
import PublicRoute from '../public-route/public-route';
import SharedLayout from '../shared-layout/shared-layout';

const MainPage = lazy(() => import('../../pages/main-page/main-page'));
const LoginPage = lazy(() => import('../../pages/login-page/login-page'));
const RegistrationPage = lazy(() => import('../../pages/registration-page/registration-page'));
const DiaryPage = lazy(() => import('../../pages/diary-page/diary-page'));
const CalculatorPage = lazy(() => import('../../pages/calculator-page/calculator-page'));
const NotFoundPage = lazy(() => import('../../pages/not-found-page/not-found-page'));

const App = () => {
  return (
    <Routes>
      <Route element={<SharedLayout />}>
        <Route element={<PublicRoute />}>
          <Route path={ROUTES.HOME} element={<MainPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTRATION} element={<RegistrationPage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path={ROUTES.DIARY} element={<DiaryPage />} />
          <Route path={ROUTES.CALCULATOR} element={<CalculatorPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
