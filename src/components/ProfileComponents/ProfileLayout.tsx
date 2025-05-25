import { Box, List, ListItem, ListItemText } from '@mui/material';
import { Outlet, Link as RouterLink } from 'react-router-dom';
import { styles } from '@components/ProfileComponents/Profile.styles.ts';

export default function ProfileLayout() {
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
        <Outlet />
      </Box>
    </Box>
  );
}
