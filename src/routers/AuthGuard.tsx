import { Navigate, Outlet } from 'react-router-dom';
import { FC } from 'react';
import { useAppSelector } from '@/hooks';
import { AppRoutes } from '@enums/enumRoutes';

interface Props {
  requireAuth: boolean;
}

const AuthGuard: FC<Props> = ({ requireAuth }) => {
  const token = useAppSelector((state) => state.login.token);

  if (!token && requireAuth) {
    return <Navigate to={`/${AppRoutes.LOGIN}`} replace />;
  }

  if (token && !requireAuth) {
    return <Navigate to={`/${AppRoutes.MAIN}`} replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
