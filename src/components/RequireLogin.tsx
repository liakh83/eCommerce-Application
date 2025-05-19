import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { JSX } from 'react';

interface RequireLoginProps {
  children: JSX.Element;
}

const RequireLogin = ({ children }: RequireLoginProps) => {
  const token = useSelector((state: RootState) => state.login.token);
  if (token) {
    return <Navigate to="/main" replace />;
  }
  return children;
};

export default RequireLogin;
