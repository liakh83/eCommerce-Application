import { styles } from '@/App.style';
import { Box } from '@mui/material';
import Footer from '@/components/Footer/Footer.tsx';
import Header from '@/components/Header/Header.tsx';
import { Outlet } from 'react-router-dom';

const App = () => {
  return (
    <Box sx={styles.app}>
      <Box component="header" sx={styles.header}>
        <Header />
      </Box>
      <Box component="main" sx={styles.content}>
        <Outlet />
      </Box>
      <Box component="footer" sx={styles.footer}>
        <Footer />
      </Box>
    </Box>
  );
};

export default App;
