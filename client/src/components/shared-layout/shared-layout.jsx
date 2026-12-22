import { Suspense } from 'react';
import { Outlet } from 'react-router';
import Header from '../header/header';
import Loader from '../loader/loader';

const SharedLayout = () => {
  return (
    <>
      <Header />
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </>
  );
};

export default SharedLayout;
