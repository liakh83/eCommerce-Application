import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const RegistrationForm = lazy(() => import('@components/RegistrationForm'));

const RegistrationPage = () => (
  <Suspense fallback={<CircularProgress />}>
    <RegistrationForm />
  </Suspense>
);

export default RegistrationPage;
