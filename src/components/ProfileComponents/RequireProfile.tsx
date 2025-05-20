import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { JSX } from 'react';

interface RequireProps {
  children: JSX.Element;
}

const RequireProfile = ({ children }: RequireProps) => {
  const token = useSelector((state: RootState) => state.login.token);
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default RequireProfile;
