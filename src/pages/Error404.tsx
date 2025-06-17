import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const Form404 = lazy(() => import('@components/Form404'));

const Error404 = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <Form404 />
    </Suspense>
  );
};

export default Error404;
