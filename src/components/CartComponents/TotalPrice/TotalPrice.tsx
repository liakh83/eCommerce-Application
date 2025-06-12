import { Box, Typography, Divider, TextField, Button } from '@mui/material';
import { styles } from '@/components/CartComponents/CartComponent.styles';
import { OneCart } from '@/utils/schemes/cartSchema';

type TotalPriceProps = {
  data: OneCart;
};

const TotalPrice = ({ data }: TotalPriceProps) => {
  return (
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
  );
};

export default TotalPrice;
