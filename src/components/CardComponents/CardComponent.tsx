import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import emptyCartImage from '/NoCard.jpg';
import { styles } from '@components/CardComponents/CardComponent.styles';
const cartItems: string[] = [];

const CartComponent = () => {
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
        {cartItems.map((item, index) => (
          <Box key={index}></Box>
        ))}
      </Box>
      <Box sx={styles.totalItem}>efe</Box>
    </Box>
  );
};

export default CartComponent;
