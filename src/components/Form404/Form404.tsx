import Lottie from 'lottie-react';
import animation404 from '@utils/Animation404.json';
import { Link } from 'react-router-dom';
import { Box, Button } from '@mui/material';
import { styles } from './Form404.styles';
import { AppRoutes } from '@utils/enums/enumRoutes';

const Form404 = () => {
  return (
    <Box sx={styles.form404}>
      <Lottie animationData={animation404} loop={true} />
      <Box sx={styles.buttonsBox}>
        <Button component={Link} to={`${AppRoutes.ROOT}`} variant="contained" sx={styles.navButtons}>
          Go to Main page
        </Button>
        <Button component={Link} to={`/${AppRoutes.CATALOG}`} variant="contained" sx={styles.navButtons}>
          Go to Catalog
        </Button>
      </Box>
    </Box>
  );
};

export default Form404;
