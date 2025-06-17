import { styles } from '@layout/MainLayout.style';
import { Box } from '@mui/material';
import Footer from '@components/Footer/Footer';
import Header from '@components/Header/Header';
import { Outlet } from 'react-router-dom';
import { useLazyGetBasicTokenApiQuery } from '@/api/getBasicTokenApi';
import { setBasicToken } from '@/redux/tokenSlice';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { useLazyAddCartQuery } from '@/api/addCartsApi';
import { useLazyIsTokenActiveQuery } from '@/api/isTokenActiveApi';
import { useEffect } from 'react';
import { setCartId } from '@/redux/cartIdSlice';
import { logout } from '@/redux/loginSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { clearCart } from '@/redux/productInCartSlice';

const MainLayout = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.token.token);
  const login = useAppSelector((state) => state.login.token);
  const [getToken] = useLazyGetBasicTokenApiQuery();
  const [getCarts] = useLazyGetCartsQuery();
  const [addCarts] = useLazyAddCartQuery();
  const [isTokenActive] = useLazyIsTokenActiveQuery();

  useEffect(() => {
    const getAllCarts = async () => {
      const anonymousToken = await getToken(null);
      dispatch(setBasicToken({ token: anonymousToken.data.access_token }));
      const carts = await getCarts({ token: anonymousToken.data.access_token });
      if (carts?.data?.results?.length === 0) {
        const cart = await addCarts({ token: anonymousToken.data.access_token });
        dispatch(setCartId({ cartId: cart?.data?.id || '' }));
        dispatch(clearCart());
      } else {
        dispatch(setCartId({ cartId: carts?.data?.results[0].id || '' }));
      }
    };
    if (!token) {
      getAllCarts();
    } else {
      const get = async () => {
        const arr = await isTokenActive({ token });
        if (!arr.data?.active) {
          if (login) {
            dispatch(clearCart());
            dispatch(logout());
            getAllCarts();
          } else {
            getAllCarts();
          }
        }
      };
      get();
    }
  }, [token, addCarts, dispatch, getCarts, getToken, isTokenActive, login]);

  if (!token) {
    return <div>Loading...</div>;
  }
  return (
    <Box sx={styles.app}>
      <Box component="header" sx={styles.header}>
        <Header />
      </Box>
      <Box component="main" sx={styles.content}>
        <Outlet />
      </Box>
      <Box component="footer" sx={styles.footer}>
        <Footer />
      </Box>
    </Box>
  );
};

export default MainLayout;
