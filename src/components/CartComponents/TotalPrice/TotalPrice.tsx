import { Box, Typography, Divider, TextField, Button } from '@mui/material';
import { styles } from '@/components/CartComponents/TotalPrice/TotalPrice.styles';
import { OneCart } from '@/utils/schemes/cartSchema';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useLazyUpdateCartQuery } from '@/api/updateCartApi';
import { clearCart } from '@/redux/productInCartSlice';

type TotalPriceProps = {
  data: OneCart;
  refetch: () => void;
};

const TotalPrice = (data: TotalPriceProps) => {
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const token = useAppSelector((state) => state.token.token);
  const [promoCode, setPromoCode] = useState('');
  const [message, setMessage] = useState('');
  const [updateCart] = useLazyUpdateCartQuery();
  const dispatch = useAppDispatch();
  const validCode = 'HOT ТЕХНО SUMMER 2025';
  const discount = data.data?.discountOnTotalPrice?.discountedAmount?.centAmount / 100 || 0;

  const handleClearAll = async () => {
    const cart = data;
    updateCart({
      token,
      cartId,
      version: cart?.data?.version || 1,
      actions: data.data.lineItems.map((el) => {
        return { action: 'removeLineItem', lineItemId: el.id };
      }),
    });
    dispatch(clearCart());
    data.refetch();
  };

  const handleApply = async () => {
    if (promoCode === validCode) {
      setMessage('Coupon applied successfully!');
      await updateCart({
        token,
        cartId,
        version: data.data.version,
        actions: [
          {
            action: 'addDiscountCode',
            code: promoCode.trim(),
          },
        ],
      });

      await data.refetch();
    } else {
      setMessage('Invalid coupon code.');
    }
  };
  return (
    <Box sx={styles.totalItem}>
      <Typography sx={styles.boldText}>Cart Totals</Typography>
      <Divider />
      <TextField
        label="Apply Coupon"
        size="small"
        value={promoCode}
        onChange={(e) => setPromoCode(e.target.value)}
        error={message.startsWith('❌')}
        helperText={message}
      />

      <Button variant="outlined" sx={styles.applyButton} onClick={handleApply}>
        Apply
      </Button>
      <Divider />
      <Box sx={styles.totalTextItem}>
        <Typography sx={styles.fontSize}>Subtotal</Typography>
        <Typography sx={styles.fontSize}>${data.data.totalPrice.centAmount / 100 + discount}</Typography>
      </Box>
      <Box sx={styles.totalTextItem}>
        <Typography sx={styles.discountFSize}>Discount</Typography>
        <Typography sx={styles.discountFSize}>${discount}</Typography>
      </Box>
      <Divider />
      <Box sx={styles.totalTextItem}>
        <Typography sx={styles.boldText}>Total</Typography>
        <Typography sx={styles.boldText}>${data.data.totalPrice.centAmount / 100}</Typography>
      </Box>
      <Button variant="contained">Proceed to Checkout</Button>
      <Button variant="outlined" sx={styles.applyButton} onClick={handleClearAll}>
        Clear all
      </Button>
    </Box>
  );
};

export default TotalPrice;
