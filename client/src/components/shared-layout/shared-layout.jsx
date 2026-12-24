import { Suspense } from 'react';
import { Outlet } from 'react-router';
import Header from '../header/header';
import Loader from '../loader/loader';
import ApiLoader from '../loader/api-loader';

const SharedLayout = () => {
  return (
    <>
      <Header />
      <ApiLoader />
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </>
  );
};

export default SharedLayout;
