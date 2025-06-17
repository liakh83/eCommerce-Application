import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const AboutUsComponent = lazy(() => import('@components/AboutUsComponent'));

const AboutUsPage = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <AboutUsComponent />
    </Suspense>
  );
};

export default AboutUsPage;
