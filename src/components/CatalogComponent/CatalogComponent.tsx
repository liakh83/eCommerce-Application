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
import { useState } from 'react';
import { useGetTokenMutation } from '@/api/getTokenApi';
import { useGetProductTypesMutation } from '@/api/getProductTypesApi';
import { useLoaderData } from 'react-router-dom';
import { Params, Results } from '@/utils/interfaces/parametersInterfaces';

const searchParameters = {
  category: '',
  sort: 'default',
  price: '',
  token: '',
  offset: 1,
  minPrice: 10000,
  maxPrice: 500000,
  search: '',
  value: 'All products',
};

const CatalogComponent = () => {
  const { products } = useLoaderData<{ products: Results }>();
  const [parameters, setParameters] = useState(searchParameters);
  const [cards, setCards] = useState<Results>(products);
  const [getToken] = useGetTokenMutation();
  const [getProduct] = useGetProductTypesMutation();

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    event.preventDefault();
    searchQuery({ ...parameters, value: newValue });
  };
  const searchQuery = async (params: Params) => {
    const tokenResponse = await getToken(null).unwrap();
    const token = tokenResponse.access_token;
    setParameters({ ...parameters, ...params });
    const productsResponse = await getProduct({ ...parameters, ...params, token: token }).unwrap();
    setCards(productsResponse);
    return productsResponse;
  };

  const handleChangePage = (event: React.ChangeEvent<unknown>, value: number) => {
    event.preventDefault();
    setParameters({ ...parameters, offset: value });
    searchQuery({ offset: value });
  };

  const handleChangePrice = (event: Event, value: number[]) => {
    event.preventDefault();
    setParameters({ ...parameters, minPrice: value[0] * 5 * 1000, maxPrice: value[1] * 5 * 1000 });
  };

  return (
    <Box sx={styles.catalogPage}>
      <Box sx={styles.sidebar}>
        <Typography>Category</Typography>
        <Typography onClick={() => searchQuery({ category: '988e8af4-b1ea-434a-ba20-e85ad7ecf3b4', offset: 1 })}>
          Laptop
        </Typography>
        <Typography onClick={() => searchQuery({ category: '9902e93a-624c-4982-b966-140cac2836c9', offset: 1 })}>
          PK
        </Typography>
        <Typography onClick={() => searchQuery({ category: 'f7f2b5b2-098d-43e8-b085-56a7f96f486e', offset: 1 })}>
          Monitors
        </Typography>
        <Box sx={styles.inputPrice}>
          <Typography>Price</Typography>
          <TextField
            type="number"
            size="small"
            value={parameters.minPrice / 100}
            onChange={(event) => setParameters({ ...parameters, minPrice: Number(event.target.value) * 100 })}
            onBlur={() => searchQuery({ offset: 1 })}
          />
          <TextField
            type="number"
            size="small"
            value={parameters.maxPrice / 100}
            onChange={(event) => setParameters({ ...parameters, maxPrice: Number(event.target.value) * 100 })}
            onBlur={() => searchQuery({ offset: 1 })}
          />
          <Slider
            size="small"
            aria-label="Small"
            min={2}
            value={[parameters.minPrice / 5 / 1000, parameters.maxPrice / 5 / 1000]}
            onChange={handleChangePrice}
            onMouseUp={() => searchQuery({ offset: 1 })}
          />
          <Typography>Size</Typography>
          <Button
            variant="outlined"
            onClick={() =>
              searchQuery({
                category: '',
                sort: 'default',
                price: '',
                token: '',
                offset: 1,
                minPrice: 10000,
                maxPrice: 500000,
                search: '',
                value: 'All products',
              })
            }
          >
            Reset
          </Button>
        </Box>
      </Box>
      <Box sx={styles.content}>
        <Tabs value={parameters.value} onChange={handleChange} sx={styles.navButton}>
          <Tab value={'All products'} label="All products" />
          <Tab value={'New products'} label="New products" />
          <Tab value={'Sale products'} label="Sale products" />
        </Tabs>
        <Box sx={styles.controllers}>
          <TextField
            size="small"
            label="search..."
            onChange={(event) => searchQuery({ ...parameters, search: event.target.value, offset: 1 })}
          />
          <FormControl>
            <InputLabel id="sort-product-label">Sort By :</InputLabel>
            <Select
              sx={styles.sortCards}
              size="small"
              labelId="sort-product-label"
              id="sort-product"
              defaultValue={'default'}
              label="Sort By :"
              onChange={(event) => searchQuery({ sort: event.target.value, offset: 1 })}
            >
              <MenuItem value={'default'}>Default</MenuItem>
              <MenuItem value={'price asc'}>Price (Cheaper at first)</MenuItem>
              <MenuItem value={'price desc'}>Price (Expensive at first)</MenuItem>
              <MenuItem value={'name.en asc'}>Name</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Pagination
          count={Math.ceil(cards.total / 9)}
          color="primary"
          page={parameters.offset}
          onChange={handleChangePage}
        />

        <Box sx={styles.productsContainer}>{<CatalogCards cards={cards} />}</Box>
        <Pagination
          count={Math.ceil(cards.total / 9)}
          color="primary"
          page={parameters.offset}
          onChange={handleChangePage}
        />
      </Box>
    </Box>
  );
};

export default CatalogComponent;
