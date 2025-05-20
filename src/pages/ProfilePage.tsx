import { Box } from '@mui/material';
import { lazy } from 'react';

const ProfileComponent = lazy(() => import('@components/MainComponent'));

const ProfilePage = () => (
  <Box>
    <ProfileComponent />
  </Box>
);

export default ProfilePage;
