import { useState } from 'react';
import { Box, Button, IconButton, Drawer, List, ListItem, ListItemText, Slide } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { styles } from '../Header.styles';
import { navItems } from '@/utils/constants/navItems';

const NavigationButtons = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleDrawer = (state: boolean) => () => setOpen(state);

  return (
    <Box>
      <IconButton onClick={toggleDrawer(!open)} sx={styles.burgerMenu}>
        {open ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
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
              {navItems.map((item) => (
                <ListItem key={item.path} component={Link} to={item.path} sx={styles.slideMenu}>
                  <ListItemText primary={item.label} primaryTypographyProps={styles.textButtonSlideMenu} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Slide>
      </Drawer>
      <Box sx={styles.rowMenu}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              variant="contained"
              sx={{
                ...styles.navButtons,
                ...(isActive && styles.activeButton),
              }}
            >
              {item.label}
            </Button>
          );
        })}
      </Box>
    </Box>
  );
};

export default NavigationButtons;
