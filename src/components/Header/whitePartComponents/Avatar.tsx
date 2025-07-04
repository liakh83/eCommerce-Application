import { Avatar, Box, Button, Drawer, IconButton, List, Slide } from '@mui/material';
import { styles } from '@components/Header/Header.styles';
import { useState } from 'react';
import { logout } from '@redux/loginSlice';
import { NavLink } from 'react-router-dom';
import { useLazyGetBasicTokenApiQuery } from '@/api/getBasicTokenApi';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { useLazyAddCartQuery } from '@/api/addCartsApi';
import { setBasicToken } from '@/redux/tokenSlice';
import { setCartId } from '@/redux/cartIdSlice';
import { clearCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { AppRoutes } from '@utils/enums/enumRoutes';

const Avatars = () => {
  const [open, setOpen] = useState(false);
  const [getToken] = useLazyGetBasicTokenApiQuery();
  const [getCarts] = useLazyGetCartsQuery();
  const [addCarts] = useLazyAddCartQuery();
  const toggleDrawer = (open: boolean) => () => {
    setOpen(open);
  };
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.login.token);

  const logOut = async () => {
    dispatch(logout());
    const anonymousToken = await getToken(null);
    const carts = await getCarts({ token: anonymousToken.data.access_token });
    if (carts?.data?.results?.length === 0) {
      const cart = await addCarts({ token: anonymousToken.data.access_token });
      dispatch(setBasicToken({ token: anonymousToken.data.access_token }));
      dispatch(setCartId({ cartId: cart?.data?.id || '' }));
    } else {
      dispatch(setCartId({ cartId: carts?.data?.results[0].id || '' }));
      dispatch(setBasicToken({ token: anonymousToken.data.access_token }));
    }
    dispatch(clearCart());
  };
  return (
    <Box>
      <IconButton onClick={token ? toggleDrawer(true) : undefined}>
        <Avatar alt="User Avatar" src="/avatar-no-authorizated.svg" />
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
            <List sx={styles.navList}>
              <Box sx={styles.bigAvatarBox}>
                <Avatar alt="User Avatar" src="/avatar-no-authorizated.svg" sx={styles.bigAvatar} />
              </Box>
              <Button component={NavLink} to={`/${AppRoutes.PROFILE}`} variant="contained" sx={styles.navButtons}>
                Profile
              </Button>
              <Button component={NavLink} to={`/${AppRoutes.CART}`} variant="contained" sx={styles.navButtons}>
                Cart
              </Button>
              <Button sx={styles.navButtons} onClick={logOut}>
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
