import { Avatar, Box, Button, Drawer, IconButton, List, Slide } from '@mui/material';
import { styles } from '@components/Header/Header.styles';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '@redux/loginSlice';
import { RootState } from '@redux/store';

const Avatars = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (open: boolean) => () => {
    setOpen(open);
  };
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.login.token);
  return (
    <Box>
      <IconButton
        onClick={() => {
          if (token) toggleDrawer(true);
        }}
        sx={{ ml: 2 }}
      >
        <Avatar alt="User Avatar" src="/avatar-no-authorizated.png" />
      </IconButton>

      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: styles.boxMenu,
        }}
      >
        <Slide in={open} direction="left">
          <Box role="presentation" onClick={toggleDrawer(false)}>
            <List>
              <Avatar alt="User Avatar" src="/avatar-no-authorizated.png" />
              <Button
                sx={styles.navButtons}
                onClick={() => {
                  dispatch(logout());
                }}
              >
                Log out
              </Button>
            </List>
          </Box>
        </Slide>
      </Drawer>
    </Box>
  );
};
export default Avatars;
