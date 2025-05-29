import { lazy, Suspense } from 'react';
import { CircularProgress } from '@mui/material';

const ProductPageComponent = lazy(() => import('@components/ProductPageComponent'));

const ProductPage = () => (
  <Suspense fallback={<CircularProgress />}>
    <ProductPageComponent />
  </Suspense>
);

export default ProductPage;
