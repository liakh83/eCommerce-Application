import { Box } from '@mui/material';
import { styles } from '@/components/Footer/Footer.styles';
import ItemAndLetter from '@/components/Footer/footerComponents/ItemAndLetter';
import CardsAndNetworks from '@/components/Footer/footerComponents/CardsAndNetworks';

const Footer = () => {
  return (
    <Box sx={styles.container}>
      <ItemAndLetter />
      <CardsAndNetworks />
    </Box>
  );
};

export default Footer;
