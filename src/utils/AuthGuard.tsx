import { Navigate, Outlet } from 'react-router-dom';
import { FC } from 'react';
import { useAppSelector } from '@/hooks';

interface Props {
  requireAuth: boolean;
}

const AuthGuard: FC<Props> = ({ requireAuth }) => {
  const token = useAppSelector((state) => state.login.token);

  if (!token && requireAuth) {
    return <Navigate to="/login" replace />;
  }

  if (token && !requireAuth) {
    return <Navigate to="/main" replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
