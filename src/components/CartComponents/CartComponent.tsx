import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import emptyCartImage from '/NoCard.webp';
import { styles } from '@/components/CartComponents/CartComponent.styles';
import { useAppSelector } from '@/hooks';
import { useGetCartByIdQuery } from '@/api/getCartByIdApi';
import TotalPrice from '@components/CartComponents/TotalPrice/TotalPrice';
import CartItem from '@components/CartComponents/CartItem/CartItem';
import { AppRoutes } from '@enums/enumRoutes';

const CartComponent = () => {
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const token = useAppSelector((state) => state.token.token);
  const { data, isLoading, refetch } = useGetCartByIdQuery({ token, cartId }, { refetchOnMountOrArgChange: true });
  if (isLoading || !data) return <div>Loading...</div>;
  if (!isLoading && data) {
    const cartItems = data.lineItems;
    const isCartEmpty = cartItems.length === 0;
    if (isCartEmpty) {
      return (
        <Box sx={styles.emptyCartContainer}>
          <Box component="img" src={emptyCartImage} alt="Empty Cart" sx={styles.emptyCartImg} />
          <Typography variant="h6" mb={2}>
            Oops! Looks like you haven't added any items to your cart yet
          </Typography>
          <Button component={Link} to={`/${AppRoutes.CATALOG}`} variant="contained">
            Continue Shopping
          </Button>
        </Box>
      );
    }

    return (
      <Box sx={styles.filledCart}>
        <CartItem data={data} refetch={refetch} />
        <TotalPrice data={data} refetch={refetch} />
      </Box>
    );
  }
};

export default CartComponent;
