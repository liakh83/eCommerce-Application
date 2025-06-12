import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import emptyCartImage from '/NoCard.jpg';
import { styles } from '@/components/CartComponents/CartComponent.styles';
import { useAppSelector } from '@/hooks';
import { useGetCartByIdQuery } from '@/api/getCartByIdApi';
import TotalPrice from './TotalPrice/TotalPrice';
import CartItem from './CartItem/CartItem';
import { RootState } from '@/redux/store';

const CartComponent = () => {
  const cartId = useAppSelector((state: RootState) => state.cartId.cartId);
  const token = useAppSelector((state: RootState) => state.token.token);
  const { data, isLoading } = useGetCartByIdQuery({ token, cartId }, { refetchOnMountOrArgChange: true });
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
          <Button component={Link} to="/catalog" variant="contained">
            Continue Shopping
          </Button>
        </Box>
      );
    }

    return (
      <Box sx={styles.filledCart}>
        <CartItem cartItems={cartItems} />
        <TotalPrice data={data} />
      </Box>
    );
  }
};

export default CartComponent;
