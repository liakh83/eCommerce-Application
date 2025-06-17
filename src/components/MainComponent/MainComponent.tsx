import { Box, IconButton, Typography } from '@mui/material';
import { styles } from './MainComponent.style';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const MainComponent = () => {
  const discountCode = 'HOT ТЕХНО SUMMER 2025';

  return (
    <>
      <Box sx={styles.discountBlock}>
        <Box sx={styles.discountBlockText}>
          <Typography sx={styles.text} variant="h1">
            HOT
          </Typography>
          <Typography sx={styles.text} variant="h2">
            SUMMER
          </Typography>
          <Typography sx={styles.signature}>All equipment is discounted in 10%</Typography>
        </Box>
        <Box sx={styles.promoCode}>
          <Typography sx={styles.discountCode}>Promo code:</Typography>
          <IconButton sx={styles.copyIcon} onClick={() => navigator.clipboard.writeText(discountCode)}>
            <ContentCopyIcon />
          </IconButton>
        </Box>

        <Typography sx={styles.discountCode}>HOT ТЕХНО SUMMER 2025</Typography>
      </Box>
    </>
  );
};

export default MainComponent;
