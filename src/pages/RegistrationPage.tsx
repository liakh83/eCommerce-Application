import { Box } from '@mui/material';
import { lazy } from 'react';

const RegistrationForm = lazy(() => import('@components/RegistrationForm'));

const RegistrationPage = () => (
  <Box>
      <RegistrationForm />
  </Box>
);

export default RegistrationPage;