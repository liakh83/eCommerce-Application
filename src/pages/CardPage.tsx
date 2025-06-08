import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const CardComponent = lazy(() => import('@components/CardComponents/CardComponent'));

const CardPage = () => (
  <Suspense fallback={<CircularProgress />}>
    <CardComponent />
  </Suspense>
);

export default CardPage;
