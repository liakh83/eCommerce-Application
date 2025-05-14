import { Box } from '@mui/material';
import { styles } from '@/components/Footer/Footer.styles';
import ItemAndLetter from '@/components/Footer/footerComponents/ItemAndLetter';
import FooterBottom from '@/components/Footer/footerComponents/CardsAndNetworks';

const Footer = () => {
  return (
    <Box sx={styles.container}>
      <ItemAndLetter />
      <FooterBottom />
    </Box>
  );
};

export default Footer;
