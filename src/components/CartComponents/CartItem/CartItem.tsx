import { OneCart } from '@/utils/schemes/cartSchema';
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
import { deleteProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { RootState } from '@/redux/store';
import { useLazyUpdateCartQuery } from '@/api/updateCartApi';
import { useLazyGetCartByIdQuery } from '@/api/getCartByIdApi';

type TotalPriceProps = {
  data: OneCart;
};

const CartItem = (data: TotalPriceProps) => {
  const dispatch = useAppDispatch();
  const [getCartById] = useLazyGetCartByIdQuery();
  const [updateCart] = useLazyUpdateCartQuery();
  const items = data.data.lineItems;
  let price: number;
  const cartId = useAppSelector((state: RootState) => state.cartId.cartId);
  const token = useAppSelector((state: RootState) => state.token.token);

  const handleDelete = async (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    const cart = await getCartById({ token, cartId });
    updateCart({
      token,
      cartId,
      version: cart?.data?.version || 1,
      actions: [{ action: 'removeLineItem', lineItemId: id }],
    });
    dispatch(deleteProductInCart(id));
  };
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
                  <IconButton color="error" onClick={(event) => handleDelete(event, item.id)}>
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
