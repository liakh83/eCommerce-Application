import { useLazyGetBasicTokenApiQuery } from '@api/getBasicTokenApi';
import { setBasicToken, tokenSelector } from '@redux/tokenSlice';
import { Typography } from '@mui/material';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { useLazyAddCartQuery } from '@/api/addCartsApi';
import { setCartId } from '@/redux/cartIdSlice';

const MainComponent = () => {
  const dispatch = useDispatch();
  const token = useSelector(tokenSelector);
  const [getToken] = useLazyGetBasicTokenApiQuery();
  const [getCarts] = useLazyGetCartsQuery();
  const [addCarts] = useLazyAddCartQuery();

  useEffect(() => {
    if (!token) {
      const getAllCarts = async () => {
        const anonymousToken = await getToken(null);
        dispatch(setBasicToken({ token: anonymousToken.data.access_token }));
        const carts = await getCarts({ token: anonymousToken.data.access_token });
        if (carts?.data?.results?.length === 0) {
          const cart = await addCarts({ token: anonymousToken.data.access_token });
          dispatch(setCartId({ cartId: cart?.data?.id || '' }));
        } else {
          dispatch(setCartId({ cartId: carts?.data?.results[0].id || '' }));
        }
      };
      getAllCarts();
    }
  }, [token, addCarts, dispatch, getCarts, getToken]);

  return (
    <>
      <Typography>Main</Typography>
    </>
  );
};

export default MainComponent;
