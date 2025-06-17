import { CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';

const ProfileComponent = lazy(() => import('@components/ProfileComponents'));

const ProfilePage = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <ProfileComponent />
    </Suspense>
  );
};

export default ProfilePage;
