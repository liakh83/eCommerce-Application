import { Box } from '@mui/material';
import { lazy, Suspense } from 'react';

const LoginSkeleton = lazy(() => import('@UI/Skeletons'));
const LoginForm = lazy(() => import('@components/LoginForm'));

const LoginPage = () => (
  <Box>
    <Suspense fallback={<LoginSkeleton />}>
      <LoginForm />
    </Suspense>
  </Box>
);

export default LoginPage;
