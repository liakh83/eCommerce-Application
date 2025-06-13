import { Box, Typography, Divider, TextField, Button } from '@mui/material';
import { styles } from '@/components/CartComponents/TotalPrice/TotalPrice.styles';
import { OneCart } from '@/utils/schemes/cartSchema';

type TotalPriceProps = {
  data: OneCart;
};

const TotalPrice = ({ data }: TotalPriceProps) => {
  return (
    <Box sx={styles.totalItem}>
      <Typography sx={styles.boldText}>Cart Totals</Typography>
      <Divider />
      <TextField label="Apply Coupon" size="small" />
      <Button variant="outlined" sx={styles.applyButton}>
        Apply
      </Button>
      <Divider />
      <Box sx={styles.totalTextItem}>
        <Typography sx={styles.fontSize}>Subtotal</Typography>
        <Typography sx={styles.fontSize}>${data.totalPrice.centAmount / 100}</Typography>
      </Box>
      <Divider />
      <Box sx={styles.totalTextItem}>
        <Typography sx={styles.boldText}>Total</Typography>
        <Typography sx={styles.boldText}>${data.totalPrice.centAmount / 100}</Typography>
      </Box>
      <Button variant="contained">Proceed to Checkout</Button>
      <Button variant="outlined" sx={styles.applyButton}>
        Clear all
      </Button>
    </Box>
  );
};

export default TotalPrice;
