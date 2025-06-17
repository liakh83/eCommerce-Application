import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const MainComponent = lazy(() => import('@components/MainComponent'));

const MainPage = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <MainComponent />
    </Suspense>
  );
};

export default MainPage;
