import { lineItems } from '@/utils/schemes/cartSchema';
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { styles } from '@components/CartComponents/CartItem/CartItem.styles';
import DeleteIcon from '@mui/icons-material/Delete';

type CartItems = {
  cartItems: lineItems[];
};

const CartItem = (cartItems: CartItems) => {
  const items = cartItems.cartItems;
  let price: number;
  return (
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
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Box sx={styles.informBox}>
                    <Box component="img" src={item.variant.images[0].url} alt={item.variant.sku} sx={styles.imgCart} />
                    <Box>
                      <Typography>{item.variant.sku}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  $
                  {
                    (price =
                      (item.variant.prices[0]?.discounted?.value?.centAmount ||
                        item.variant.prices[0].value.centAmount) / 100)
                  }
                </TableCell>
                <TableCell>
                  <Box sx={styles.informBox}>
                    <IconButton></IconButton>
                    <Typography>{item.quantity}</Typography>
                    <IconButton></IconButton>
                  </Box>
                </TableCell>
                <TableCell>${(item.quantity * price).toFixed(2)}</TableCell>
                <TableCell>
                  <IconButton>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CartItem;
