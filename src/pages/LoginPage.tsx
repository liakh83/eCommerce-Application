import { lazy, Suspense } from 'react';

const LoginSkeleton = lazy(() => import('@UI/Skeletons'));
const LoginForm = lazy(() => import('@components/LoginForm'));

const LoginPage = () => (
  <Suspense fallback={<LoginSkeleton />}>
    <LoginForm />
  </Suspense>
);

export default LoginPage;
