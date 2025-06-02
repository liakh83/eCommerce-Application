import {
  Box,
  Button,
  FormControl,
  InputLabel,
  ListItemButton,
  ListItemIcon,
  ListItemText,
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
import { useState } from 'react';
import { useGetProductTypesQuery } from '@/api/getProductTypesApi';
import { Params } from '@/utils/interfaces/parametersInterfaces';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { setCatalogParam } from '@/redux/catalogSlice';
import LaptopIcon from '@mui/icons-material/Laptop';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import ScreenshotMonitorIcon from '@mui/icons-material/ScreenshotMonitor';
import { tokenSelector } from '@/redux/tokenSlice';

const CatalogComponent = () => {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.catalog.catalogParam);
  const token = useSelector(tokenSelector);
  const { data, isLoading } = useGetProductTypesQuery({ ...products, token: token });
  const [price, setPrice] = useState<Params>({ ...products });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    event.preventDefault();
    dispatch(setCatalogParam({ ...products, value: newValue }));
  };

  const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
    event.preventDefault();
    dispatch(setCatalogParam({ ...products, offset: value }));
  };

  const handleChangePrice = (event: Event, value: number[]) => {
    event.preventDefault();
    setPrice({ ...products, minPrice: value[0] * 5 * 1000, maxPrice: value[1] * 5 * 1000 });
  };

  return (
    <Box sx={styles.catalogPage}>
      <Box sx={styles.sidebar}>
        <Typography>Category</Typography>
        <ListItemButton
          onClick={() =>
            dispatch(setCatalogParam({ ...products, category: '988e8af4-b1ea-434a-ba20-e85ad7ecf3b4', offset: 1 }))
          }
        >
          <ListItemIcon>
            <LaptopIcon />
          </ListItemIcon>
          <ListItemText primary="Laptop" />
        </ListItemButton>
        <ListItemButton
          onClick={() =>
            dispatch(setCatalogParam({ ...products, category: '9902e93a-624c-4982-b966-140cac2836c9', offset: 1 }))
          }
        >
          <ListItemIcon>
            <PowerSettingsNewIcon />
          </ListItemIcon>
          <ListItemText primary="PK" />
        </ListItemButton>
        <ListItemButton
          onClick={() =>
            dispatch(setCatalogParam({ ...products, category: 'f7f2b5b2-098d-43e8-b085-56a7f96f486e', offset: 1 }))
          }
        >
          <ListItemIcon>
            <ScreenshotMonitorIcon />
          </ListItemIcon>
          <ListItemText primary="Monitors" />
        </ListItemButton>
        <Box sx={styles.inputPrice}>
          <Typography>Price</Typography>
          <TextField
            type="number"
            size="small"
            value={price.minPrice / 100}
            onChange={(event) => setPrice({ ...products, minPrice: Number(event.target.value) * 100 })}
            onBlur={() => dispatch(setCatalogParam({ ...price, offset: 1 }))}
          />
          <TextField
            type="number"
            size="small"
            value={price.maxPrice / 100}
            onChange={(event) => setPrice({ ...products, maxPrice: Number(event.target.value) * 100 })}
            onBlur={() => dispatch(setCatalogParam({ ...price, offset: 1 }))}
          />
          <Slider
            size="small"
            aria-label="Small"
            min={2}
            value={[price.minPrice / 5 / 1000, price.maxPrice / 5 / 1000]}
            onChange={handleChangePrice}
            onChangeCommitted={() => dispatch(setCatalogParam({ ...price, offset: 1 }))}
          />
          <Typography>Size</Typography>
          <Button
            variant="outlined"
            onClick={() =>
              dispatch(
                setCatalogParam({
                  category: '',
                  sort: 'default',
                  price: '',
                  token: '',
                  offset: 1,
                  minPrice: 10000,
                  maxPrice: 500000,
                  search: '',
                  value: 'All products',
                }),
              )
            }
          >
            Reset
          </Button>
        </Box>
      </Box>
      <Box sx={styles.content}>
        <Tabs value={products.value} onChange={handleChange} sx={styles.navButton}>
          <Tab value={'All products'} label="All products" />
          <Tab value={'Sale products'} label="Sale products" />
        </Tabs>
        <Box sx={styles.controllers}>
          <TextField
            size="small"
            label="search..."
            value={products.search}
            onChange={(event) => dispatch(setCatalogParam({ ...products, search: event.target.value, offset: 1 }))}
          />
          <FormControl>
            <InputLabel id="sort-product-label">Sort By :</InputLabel>
            <Select
              sx={styles.sortCards}
              size="small"
              labelId="sort-product-label"
              id="sort-product"
              value={products.sort}
              label="Sort By :"
              onChange={(event) => dispatch(setCatalogParam({ ...products, sort: event.target.value, offset: 1 }))}
            >
              <MenuItem value={'default'}>Default</MenuItem>
              <MenuItem value={'price asc'}>Price (Cheaper at first)</MenuItem>
              <MenuItem value={'price desc'}>Price (Expensive at first)</MenuItem>
              <MenuItem value={'name.en asc'}>Name</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Pagination
          count={Math.ceil(data.total / 9)}
          color="primary"
          page={products.offset}
          onChange={handleChangePage}
        />

        <Box sx={styles.productsContainer}>{<CatalogCards cards={data} />}</Box>
        <Pagination
          count={Math.ceil(data.total / 9)}
          color="primary"
          page={products.offset}
          onChange={handleChangePage}
        />
      </Box>
    </Box>
  );
};

export default CatalogComponent;
