import { lazy, Suspense } from 'react';
import LoginSkeleton from '@UI/Skeletons/Skeletons';

const LoginForm = lazy(() => import('@components/LoginForm'));

const LoginPage = () => {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginForm />
    </Suspense>
  );
};

export default LoginPage;
