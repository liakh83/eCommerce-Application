import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  InputLabel,
  List,
  ListItem,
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
import { FormEvent, useState } from 'react';
import { useGetProductTypesQuery } from '@api/getProductTypesApi';
import { Params } from '@interfaces/parametersInterfaces';
import { setCatalogParam } from '@redux/catalogSlice';
import LaptopIcon from '@mui/icons-material/Laptop';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import ScreenshotMonitorIcon from '@mui/icons-material/ScreenshotMonitor';
import { Outlet, useNavigate, useParams, Link as RouterLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { AppRoutes } from '@enums/enumRoutes';

const brand = [
  'LG',
  'Acer',
  'JET',
  'Dell',
  'Honor',
  'HAFF',
  'Lenovo',
  'AFF',
  'MSI',
  'Huawei',
  'Thunderobot',
  'ASUS',
  'AOC',
  'Machcreator',
  'Philips',
  'Chuwi',
];

const CatalogComponent = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.catalog.catalogParam);
  const token = useAppSelector((state) => state.token.token);
  const { id } = useParams<{ id: string }>();
  const { selectedIndex } = useParams<{ selectedIndex: string }>();
  const { categoryName } = useParams<{ categoryName: string }>();

  const { data, isLoading, isFetching, refetch } = useGetProductTypesQuery({
    ...products,
    category: id || '',
    selectedIndex: selectedIndex || '3',
    token: token,
  });

  const [price, setPrice] = useState<Params>({ ...products });
  const navigate = useNavigate();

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

  const handleChangeCategory = (id: string, categoryName: string, selectedIndex: string) => {
    dispatch(setCatalogParam({ ...products, category: id, offset: 1, selectedIndex: selectedIndex }));
    navigate(`${categoryName}/${selectedIndex}/${id}`);
  };

  const handleChangePriceDel = () => {
    setPrice({ ...products, minPrice: 10000, maxPrice: 500000 });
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
        selectedIndex: '3',
        brand: [],
      }),
    );
    navigate(``);
  };

  const handleChangeBrand = (event: FormEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLInputElement) {
      if (event.target.checked) {
        const checkedBrand = [...products.brand];
        checkedBrand.push(event.target.value);
        dispatch(setCatalogParam({ ...products, brand: checkedBrand }));
        refetch();
      } else {
        const index = products.brand.indexOf(event.target.value);
        const checkedBrand = [...products.brand];
        checkedBrand.splice(index, 1);
        dispatch(setCatalogParam({ ...products, brand: checkedBrand }));
        refetch();
      }
    }
  };
  return (
    <Box sx={styles.catalogPage}>
      <Box sx={styles.sidebar}>
        <Typography sx={styles.header}>Category</Typography>
        <List component="nav" sx={styles.listContainer}>
          <ListItemButton
            sx={styles.listButton}
            selected={`${selectedIndex}` === '0'}

            onClick={() => handleChangeCategory('980475ac-f8d3-414a-a727-cfba3c62339b', 'laptop', '0')}
          >
            <ListItemIcon sx={styles.listIcon}>
              <LaptopIcon />
            </ListItemIcon>
            <ListItemText primary="Laptop" />
          </ListItemButton>
          <ListItemButton
            sx={styles.listButton}
            selected={`${selectedIndex}` === '1'}
            onClick={() => handleChangeCategory('4796511b-414a-4959-a0bb-a6ea98672d3b', 'PK', '1')}
          >
            <ListItemIcon sx={styles.listIcon}>
              <PowerSettingsNewIcon />
            </ListItemIcon>
            <ListItemText primary="PK" />
          </ListItemButton>
          <ListItemButton
            sx={styles.listButton}
            selected={`${selectedIndex}` === '2'}

            onClick={() => handleChangeCategory('65db26bf-6b7b-4ddc-9027-19e157ee52cb', 'monitors', '2')}
          >
            <ListItemIcon sx={styles.listIcon}>
              <ScreenshotMonitorIcon />
            </ListItemIcon>
            <ListItemText primary="Monitors" />
          </ListItemButton>
        </List>
        <Box sx={styles.inputPrice}>
          <Typography sx={styles.header}>Price</Typography>
          <Box sx={styles.inputContainer}>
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
          </Box>

          <Slider
            size="small"
            aria-label="Small"
            sx={styles.Slider}
            min={2}
            value={[price.minPrice / 5 / 1000, price.maxPrice / 5 / 1000]}
            onChange={handleChangePrice}
            onChangeCommitted={() => dispatch(setCatalogParam({ ...price, offset: 1 }))}
          />
          <Typography sx={styles.header}>Brand</Typography>
          <FormGroup onChange={handleChangeBrand}>
            {brand.map((element, key) => {
              return (
                <FormControlLabel
                  key={key}
                  value={element}
                  control={<Checkbox />}
                  label={element}
                  checked={products.brand.includes(element)}
                />
              );
            })}
          </FormGroup>
          <Button variant="outlined" onClick={handleChangePriceDel}>
            Reset
          </Button>
        </Box>
      </Box>
      <Box sx={styles.content}>
        <Box>
          <List sx={styles.breadcrumbs}>
            <ListItem component={RouterLink} to={`/${AppRoutes.CATALOG}`} sx={styles.listItem}>
              <ListItemText primary="catalog" text-align="center" />
            </ListItem>
            {categoryName ? (
              <>
                <Typography sx={styles.breadcrumbsElem}>{'>>>'}</Typography>
                <ListItem component={RouterLink} to={`${categoryName}/${selectedIndex}/${id}`}>
                  <ListItemText primary={`${categoryName}`} text-align="center" />
                </ListItem>
              </>
            ) : (
              ''
            )}
          </List>
        </Box>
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
        <Box>
          <Outlet context={{ data, isLoading, isFetching }} />
        </Box>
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
