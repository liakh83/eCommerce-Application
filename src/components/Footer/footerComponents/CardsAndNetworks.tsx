import { Box, Typography, IconButton, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { styles } from '@/components/Footer/Footer.styles';

const CardsAndNetworks = () => {
  return (
    <Box sx={styles.footerBottom}>
      <Box>
        <Link href="https://facebook.com" target="_blank" rel="noopener">
          <IconButton sx={styles.white} aria-label="Facebook">
            <FacebookIcon />
          </IconButton>
        </Link>
        <Link href="https://instagram.com" target="_blank" rel="noopener">
          <IconButton sx={styles.white} aria-label="Instagram">
            <InstagramIcon />
          </IconButton>
        </Link>
      </Box>
      <Typography sx={styles.yearFooter}>Copyright © 2025 Shop Pty. Ltd.</Typography>
    </Box>
  );
};

export default CardsAndNetworks;
