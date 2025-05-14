import { Link } from 'react-router-dom';
import { IconButton, Badge, Box } from '@mui/material';
import { styles } from '@/components/Header/Header.styles.ts';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Avatars from '@/components/Header/whitePartComponents/Avatar.tsx';
import NavigationButtons from '@/components/Header/whitePartComponents/NavButtons.tsx';
import WorkingHours from '@/components/Header/blackPartComponents/WorkingHours.tsx';
import AdressPanel from '@/components/Header/blackPartComponents/AdressPanel.tsx';
import Contacts from '@/components/Header/blackPartComponents/Contacts.tsx';
import { useMediaQuery } from '@mui/material';

const Header = () => {
  const isBelow750 = useMediaQuery('(max-width:750px)');
  return (
    <Box sx={styles.container}>
      <Box sx={styles.blackPart}>
        <Box sx={styles.blackPartContainer}>
          <WorkingHours />
          {!isBelow750 && <AdressPanel />}
          <Contacts />
        </Box>
      </Box>

      <Box sx={styles.whitePart}>
        {!isBelow750 && (
          <Link to="/">
            <Box component="img" src="../../public/logo.png" alt="logo" sx={styles.imgLogo} />
          </Link>
        )}
        <Box>
          <NavigationButtons />
        </Box>
        <Box sx={styles.usersButtons}>
          <IconButton>
            <SearchIcon />
          </IconButton>
          <Link to="/Card">
            <IconButton>
              <Badge badgeContent={4} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Link>
          <Avatars />
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
