import { Box, Typography, IconButton, Link } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { styles } from '@components/Header/blackPartComponents/blackPartComponents.styles';

const Contacts = () => {
  return (
    <Box sx={styles.contactsContainer}>
      <Typography sx={styles.whiteText}>
        Call Us:&nbsp;
        <Typography component="span" sx={styles.whiteText}>
          (00) 1234 5678
        </Typography>
      </Typography>

      <Box sx={styles.icons}>
        <Link href="https://facebook.com" target="_blank" rel="noopener">
          <IconButton sx={styles.white}>
            <FacebookIcon />
          </IconButton>
        </Link>
        <Link href="https://instagram.com" target="_blank" rel="noopener">
          <IconButton sx={styles.white}>
            <InstagramIcon />
          </IconButton>
        </Link>
      </Box>
    </Box>
  );
};

export default Contacts;
