import {
  Box,
  Typography,
  Button,
  Divider,
  TextField,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Link } from 'react-router-dom';
import emptyCartImage from '/NoCard.jpg';
import { styles } from '@components/CardComponents/CardComponent.styles';
import { useAppSelector } from '@/hooks';
import { cartIdSelector } from '@/redux/cartIdSlice';
import { useGetCartByIdQuery } from '@/api/getCartByIdApi';
import { tokenSelector } from '@/redux/tokenSlice';

const CartComponent = () => {
  const cartId = useAppSelector(cartIdSelector);
  const token = useAppSelector(tokenSelector);
  const { data, isLoading } = useGetCartByIdQuery({
    token: token,
    cartId: cartId,
  });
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
        <Box sx={styles.cardList}>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cartItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Box sx={styles.informBox}>
                        <Box
                          component="img"
                          src={item.variant.images[0].url}
                          alt={item.variant.sku}
                          sx={styles.imgCart}
                        />
                        <Box>
                          <Typography>{item.variant.sku}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      $
                      {item.variant.prices[0]?.discounted?.value?.centAmount || item.variant.prices[0].value.centAmount}
                    </TableCell>
                    <TableCell>
                      <Box sx={styles.informBox}>
                        <IconButton></IconButton>
                        <Typography>{item.quantity}</Typography>
                        <IconButton></IconButton>
                      </Box>
                    </TableCell>
                    <TableCell>
                      $
                      {(
                        item.quantity *
                        (item.variant.prices[0]?.discounted?.value?.centAmount ||
                          item.variant.prices[0].value.centAmount)
                      ).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <IconButton color="error"></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
        <Box sx={styles.totalItem}>
          <Typography variant="h6" gutterBottom>
            Cart Totals
          </Typography>
          <Divider />
          <TextField label="Apply Coupon" size="small" fullWidth />
          <Button variant="outlined" fullWidth sx={styles.applyButton}>
            Apply
          </Button>
          <Divider />
          <Box sx={styles.totalTextItem}>
            <Typography>Subtotal</Typography>
            <Typography>${data.totalPrice.centAmount}</Typography>
          </Box>
          <Divider />
          <Box sx={styles.totalTextItem}>
            <Typography sx={styles.boldText}>Total</Typography>
            <Typography sx={styles.boldText}>${data.totalPrice.centAmount}</Typography>
          </Box>
          <Button variant="contained" fullWidth>
            Proceed to Checkout
          </Button>
          <Button variant="outlined" fullWidth sx={styles.applyButton}>
            Clear all
          </Button>
        </Box>
      </Box>
    );
  }
};

export default CartComponent;
