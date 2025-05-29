import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Slider,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { styles } from './Catalog.style';
import { CatalogCards } from './CatalogCards/CatalogCards';

const CatalogComponent = () => {
  let value = 0;
  const handleChange = () => {
    return (value = 1);
  };
  return (
    <Box sx={styles.catalogPage}>
      <Box sx={styles.sidebar}>
        <Typography>Category</Typography>
        <Typography>Laptop</Typography>
        <Typography>PK</Typography>
        <Typography>Monitors</Typography>
        <Box sx={styles.inputPrice}>
          <Typography>Price</Typography>
          <TextField size="small" />
          <TextField size="small" />
          <Slider size="small" defaultValue={0} aria-label="Small" valueLabelDisplay="auto" />
          <Typography>Size</Typography>
          <Button variant="outlined">Reset</Button>
        </Box>
      </Box>
      <Box sx={styles.content}>
        <Tabs value={value} onChange={handleChange} sx={styles.navButton}>
          <Tab value={0} label="All products" />
          <Tab value={1} label="New products" />
          <Tab value={2} label="Sale products" />
        </Tabs>
        <Box sx={styles.controllers}>
          <TextField size="small" label="search..." />
          <FormControl>
            <InputLabel id="sort-product-label">Sort By :</InputLabel>
            <Select
              sx={styles.sortCards}
              size="small"
              labelId="sort-product-label"
              id="sort-product"
              value="default"
              label="Sort By :"
            >
              <MenuItem value="default">Default</MenuItem>
              <MenuItem value="price">Price</MenuItem>
              <MenuItem value="name">Name</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Pagination size="small" count={10} color="primary" />
        <Box sx={styles.productsContainer}>{<CatalogCards />}</Box>
        <Pagination size="small" count={10} color="primary" />
      </Box>
    </Box>
  );
};

export default CatalogComponent;
