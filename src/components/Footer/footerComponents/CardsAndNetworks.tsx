import { Box, Divider, Typography, IconButton, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { styles } from '@/components/Footer/Footer.styles';

const FooterBottom = () => {
  return (
    <Box sx={{ backgroundColor: '#000', marginTop: '0px', padding: '0 10px' }}>
      <Divider sx={{ backgroundColor: '#444' }} />

      <Box sx={styles.footerBottom}>
        <Box>
          <Link href="https://facebook.com" target="_blank" rel="noopener">
            <IconButton sx={styles.icons} aria-label="Facebook">
              <FacebookIcon />
            </IconButton>
          </Link>
          <Link href="https://instagram.com" target="_blank" rel="noopener">
            <IconButton sx={styles.icons} aria-label="Instagram">
              <InstagramIcon />
            </IconButton>
          </Link>
        </Box>
        <Typography sx={styles.yearFooter}>Copyright © 2025 Shop Pty. Ltd.</Typography>
      </Box>
    </Box>
  );
};

export default FooterBottom;
