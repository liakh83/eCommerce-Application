import { NavLink } from 'react-router-dom';
import { IconButton, Badge, Box } from '@mui/material';
import { styles } from '@components/Header/Header.styles';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Avatars from '@components/Header/whitePartComponents/Avatar';
import NavigationButtons from '@components/Header/whitePartComponents/NavButtons';
import WorkingHours from '@components/Header/blackPartComponents/WorkingHours';
import AddressPanel from '@/components/Header/blackPartComponents/AddressPanel';
import Contacts from '@components/Header/blackPartComponents/Contacts';
import { AppRoutes } from '@utils/enums/enumRoutes';

const Header = () => {
  return (
    <Box sx={styles.container}>
      <Box sx={styles.blackPart}>
        <Box sx={styles.blackPartContainer}>
          <WorkingHours />
          <AddressPanel />
          <Contacts />
        </Box>
      </Box>

      <Box sx={styles.whitePart}>
        <Box component={NavLink} to={AppRoutes.ROOT} sx={styles.imgLogoLink}>
          <Box component="img" src="/logo.png" alt="logo" sx={styles.imgLogo} />
        </Box>

        <Box>
          <NavigationButtons />
        </Box>
        <Box sx={styles.usersButtons}>
          <IconButton>
            <SearchIcon />
          </IconButton>
          <NavLink to={`/${AppRoutes.CART}`}>
            <IconButton>
              <Badge badgeContent={4} color="primary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </NavLink>
          <Avatars />
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
