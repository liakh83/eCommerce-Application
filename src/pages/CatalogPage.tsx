import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const CatalogComponent = lazy(() => import('@components/CatalogComponent'));

const CatalogPage = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <CatalogComponent />
    </Suspense>
  );
};

export default CatalogPage;
