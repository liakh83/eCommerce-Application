import { Box, Typography, TextField, Button, Stack } from '@mui/material';
import { styles } from '@/components/Footer/Footer.styles';

const ItemAndLetter = () => {
  return (
    <Box sx={styles.itemContainer}>
      <Box>
        <Typography variant="h4" sx={styles.itemFirstString}>
          Sign Up To Our Newsletter.
        </Typography>
        <Typography variant="body1" sx={styles.itemSecondString}>
          Be the first to hear about the latest offers.
        </Typography>
      </Box>

      <Stack direction="row" spacing={2} sx={styles.stack}>
        <TextField
          variant="outlined"
          placeholder="Your Email"
          fullWidth
          InputProps={{
            sx: styles.input,
          }}
          InputLabelProps={{
            sx: {
              color: '#fff',
            },
          }}
        />
        <Button variant="contained" sx={styles.inputButton}>
          Subscribe
        </Button>
      </Stack>
    </Box>
  );
};

export default ItemAndLetter;
