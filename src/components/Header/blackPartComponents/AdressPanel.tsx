import { Box, Typography, Link } from '@mui/material';
import { styles } from '@/components/Header/blackPartComponents/blackPartComponents.styles.ts';

export default function AdressPanel() {
  return (
    <Box sx={styles.adressContainer}>
      <Typography sx={styles.greyText}>
        Visit our showroom in&nbsp;
        <Typography component="span" sx={styles.greyText}>
          1234 Street Address City Address, 1234
        </Typography>
        &nbsp;
        <Link href="mailto:info@example.com" underline="always" sx={styles.whiteText}>
          Contact Us
        </Link>
      </Typography>
    </Box>
  );
}
