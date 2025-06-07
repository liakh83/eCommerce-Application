import { Box, List, ListItem, ListItemText } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { useGetUserProfileQuery } from '@api/getUserProfileApi';
import { useAppSelector } from '@/hooks';

const ProfileLayout = () => {
  const token = useAppSelector((state) => state.login.token);
  const { data: userData, isLoading, refetch } = useGetUserProfileQuery(token);

  if (isLoading || !userData) return <div>Loading...</div>;

  return (
    <Box sx={styles.mainLayoutContainer}>
      <Box sx={styles.listBox}>
        <List>
          <ListItem component={RouterLink} to="/profile/">
            <ListItemText primary="User Information" sx={styles.navButtons} />
          </ListItem>
          <ListItem component={RouterLink} to="/profile/password">
            <ListItemText primary="User Password" sx={styles.navButtons} />
          </ListItem>
          <ListItem component={RouterLink} to="/profile/address">
            <ListItemText primary="User Address" sx={styles.navButtons} />
          </ListItem>
        </List>
      </Box>

      <Box component="main" sx={styles.renderBox}>
        <Outlet context={{ userData, token, refetch }} />
      </Box>
    </Box>
  );
};

export default ProfileLayout;
