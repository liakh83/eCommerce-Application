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
  useMediaQuery,
} from '@mui/material';
import { styles } from '@components/CartComponents/CartItem/CartItem.styles';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { deleteProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useLazyUpdateCartQuery } from '@/api/updateCartApi';

type TotalPriceProps = {
  data: OneCart;
  refetch: () => void;
};

const CartItem = (data: TotalPriceProps) => {
  const dispatch = useAppDispatch();
  const [updateCart] = useLazyUpdateCartQuery();
  const items = data.data.lineItems;
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const token = useAppSelector((state) => state.token.token);
  const isMobile = useMediaQuery('(max-width:600px)');

  const handleDelete = async (id: string, productId: string) => {
    const cart = data;
    await updateCart({
      token,
      cartId,
      version: cart?.data?.version || 1,
      actions: [{ action: 'removeLineItem', lineItemId: id }],
    });
    dispatch(deleteProductInCart(productId));
    await data.refetch();
  };
  const handleAdd = (itemId: string, currentQuantity: number) => {
    handleChangeQuantity(itemId, currentQuantity + 1);
  };

  const handleRemove = (itemId: string, currentQuantity: number, productId: string) => {
    if (currentQuantity > 1) {
      handleChangeQuantity(itemId, currentQuantity - 1);
    } else {
      handleDelete(itemId, productId);
    }
  };
  const handleChangeQuantity = async (lineItemId: string, newQuantity: number) => {
    const cart = data;

    if (!cart?.data) return;

    await updateCart({
      token,
      cartId,
      version: cart.data.version,
      actions: [
        {
          action: 'changeLineItemQuantity',
          lineItemId,
          quantity: newQuantity,
        },
      ],
    });

    await data.refetch();
  };
  return (
    <Box sx={styles.cardList}>
      {isMobile ? (
        <>
          {items.map((item) => {
            const price =
              (item.variant.prices[0]?.discounted?.value?.centAmount || item.variant.prices[0].value.centAmount) / 100;

            return (
              <Paper key={item.id} sx={styles.mobileCard}>
                <Box sx={styles.mobileImageWrapper}>
                  <Box component="img" src={item.variant.images[0].url} alt={item.variant.sku} sx={styles.imgCart} />
                </Box>

                <Typography sx={styles.mobileTitle}>{item.variant.sku}</Typography>

                <Box sx={styles.mobilePriceLine}>
                  <Typography>Price: ${price}</Typography>

                  <Box sx={styles.queBox}>
                    <IconButton onClick={() => handleRemove(item.id, item.quantity, item.productId)}>
                      <RemoveIcon />
                    </IconButton>
                    <Typography>{item.quantity}</Typography>
                    <IconButton onClick={() => handleAdd(item.id, item.quantity)}>
                      <AddIcon />
                    </IconButton>
                  </Box>

                  <Typography>Total: ${(item.quantity * price).toFixed(2)}</Typography>
                </Box>

                <Box sx={styles.mobileDel}>
                  <IconButton onClick={() => handleDelete(item.id, item.productId)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Paper>
            );
          })}
        </>
      ) : (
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
              {items.map((item) => {
                const price =
                  (item.variant.prices[0]?.discounted?.value?.centAmount || item.variant.prices[0].value.centAmount) /
                  100;

                return (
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
                          <Typography sx={styles.informBoxText}>{item.variant.sku}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>${price}</TableCell>
                    <TableCell>
                      <Box sx={styles.queBox}>
                        <IconButton onClick={() => handleRemove(item.id, item.quantity, item.productId)}>
                          <RemoveIcon />
                        </IconButton>
                        <Typography>{item.quantity}</Typography>
                        <IconButton onClick={() => handleAdd(item.id, item.quantity)}>
                          <AddIcon />
                        </IconButton>
                      </Box>
                    </TableCell>
                    <TableCell>${(item.quantity * price).toFixed(2)}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleDelete(item.id, item.productId)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default CartItem;
