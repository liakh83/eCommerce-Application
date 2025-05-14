import { Box } from '@mui/material';
import { styles } from './Footer.styles';
import ItemAndLetter from './footerComponents/ItemAndLetter';
import FooterBottom from './footerComponents/CardsAndNetworks';

const Footer = () => {
  return (
    <Box sx={styles.container}>
      <ItemAndLetter />
      <FooterBottom />
    </Box>
  );
};

export default Footer;
