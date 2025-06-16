import { NavLink } from 'react-router-dom';
import { IconButton, Badge, Box } from '@mui/material';
import { styles } from '@components/Header/Header.styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Avatars from '@components/Header/whitePartComponents/Avatar';
import NavigationButtons from '@components/Header/whitePartComponents/NavButtons';
import WorkingHours from '@components/Header/blackPartComponents/WorkingHours';
import AddressPanel from '@/components/Header/blackPartComponents/AddressPanel';
import Contacts from '@components/Header/blackPartComponents/Contacts';
import { AppRoutes } from '@utils/enums/enumRoutes';
import { useAppSelector } from '@/hooks';
import { useGetCartByIdQuery } from '@/api/getCartByIdApi';

const Header = () => {
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const token = useAppSelector((state) => state.token.token);
  //   const getCartById = useLazyGetCartByIdQuery()
  const { data } = useGetCartByIdQuery(
    { token, cartId },
    {
      refetchOnMountOrArgChange: true,
      pollingInterval: 0,
    },
  );

  const totalQuantity = data?.lineItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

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
          <NavLink to={`/${AppRoutes.CART}`}>
            <IconButton>
              <Badge badgeContent={totalQuantity} color="primary">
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
