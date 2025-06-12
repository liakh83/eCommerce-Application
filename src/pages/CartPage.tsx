import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const CardComponent = lazy(() => import('@/components/CartComponents/CartComponent'));

const CartPage = () => (
  <Suspense fallback={<CircularProgress />}>
    <CardComponent />
  </Suspense>
);


export default CartPage;
