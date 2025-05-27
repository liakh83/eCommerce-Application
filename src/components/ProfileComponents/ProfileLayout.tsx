import { Box, List, ListItem, ListItemText } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import { styles } from '@components/ProfileComponents/Profile.styles.ts';
import { useGetUserProfileQuery } from '@/api/getUserProfileApi';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';

export default function ProfileLayout() {
  const token = useSelector((state: RootState) => state.login.token);
  const { data: userData, isLoading, refetch } = useGetUserProfileQuery(token);
  if (isLoading || !userData) return <div>Loading...</div>;
  return (
    <Box sx={styles.mainLayoutContainer}>
      <Box sx={styles.listBox}>
        <List>
          <ListItem component={RouterLink} to="/profile/">
            <ListItemText primary="User Information" sx={styles.navButtons} text-align="center" />
          </ListItem>
          <ListItem component={RouterLink} to="/profile/password">
            <ListItemText primary="User Password" sx={styles.navButtons} text-align="center" />
          </ListItem>
          <ListItem component={RouterLink} to="/profile/address">
            <ListItemText primary="User Address" sx={styles.navButtons} text-align="center" />
          </ListItem>
        </List>
      </Box>

      <Box component="main" sx={styles.renderBox}>
        <Outlet context={{ userData, token, refetch }} />
      </Box>
    </Box>
  );
}
