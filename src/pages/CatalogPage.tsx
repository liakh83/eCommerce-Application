import { Box } from '@mui/material';
import { lazy } from 'react';

const CatalogComponent = lazy(() => import('@components/CatalogComponent'));

const CatalogPage = () => (
  <Box>
    <CatalogComponent />
  </Box>
);

export default CatalogPage;
