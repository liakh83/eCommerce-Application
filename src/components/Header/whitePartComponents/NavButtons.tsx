import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Slide,
} from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { styles } from '../Header.styles.ts';

const navItems = [
  { label: 'Main', path: '/Main' },
  { label: 'Catalog', path: '/Catalog' },
  { label: 'About us', path: '/About_us' },
  { label: 'Login', path: '/Login' },
  { label: 'Register', path: '/Registers' },
];

const NavigationButtons = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery('(max-width:750px)');
  const [open, setOpen] = useState(false);

  const toggleDrawer = (state: boolean) => () => setOpen(state);

  return (
    <>
      {isMobile ? (
        <>
          <IconButton onClick={toggleDrawer(!open)} sx={{ ml: 1 }}>
            {open ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
          </IconButton>

          <Drawer
            anchor="right"
            open={open}
            onClose={toggleDrawer(false)}
            PaperProps={{
              sx: {
                backgroundColor: theme.palette.background.default,
                width: '80vw',
                maxWidth: 300,
                padding: 2,
              },
            }}
          >
            <Slide in={open} direction="left">
              <Box role="presentation" onClick={toggleDrawer(false)}>
                <List>
                  {navItems.map((item) => (
                    <ListItem
                      key={item.path}
                      component={Link}
                      to={item.path}
                      sx={{
                        color: theme.palette.text.primary,
                        borderBottom: '1px solid #ccc',
                        textAlign: 'left',
                      }}
                    >
                      <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{ fontSize: '1.1rem', fontWeight: 500 }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Slide>
          </Drawer>
        </>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {navItems.map((item) => (
            <Button key={item.path} component={Link} to={item.path} variant="contained" sx={styles.navButtons}>
              {item.label}
            </Button>
          ))}
        </Box>
      )}
    </>
  );
};

export default NavigationButtons;
