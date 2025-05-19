import { Box } from '@mui/material';
import { lazy } from 'react';

const MainComponent = lazy(() => import('@components/MainComponent'));

const MainPage = () => (
  <Box>
    <MainComponent />
  </Box>
);

export default MainPage;
