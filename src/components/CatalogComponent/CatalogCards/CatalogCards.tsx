import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { styles } from './CatalogCards.style';
import { useLoaderData } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Product } from '@utils/types';

export const CatalogCards = () => {
  const navigate = useNavigate();

  const handleClick = (id: string) => {
    navigate(`/product/${id}`);
  };

  const { products } = useLoaderData<{ products: Product[] }>();
  return (
    <Box sx={styles.products}>
      {products.map((elem, n: number) => {
        const productName = elem.masterData.current.masterVariant.sku;
        return (
          <Card sx={styles.basicContainer} key={n}>
            <CardMedia
              sx={styles.imgContainer}
              component="img"
              image={elem.masterData.current.masterVariant.images[0].url}
              alt="Paella dish"
            />
            <CardContent>
              <Typography variant="h6" sx={styles}>
                {productName.length < 35 ? productName : productName.slice(0, 35) + '...'}
              </Typography>
              <Typography variant="h5" sx={styles.price}>
                {'$ ' + elem.masterData.current.masterVariant.prices[0].value.centAmount / 100}
              </Typography>
            </CardContent>
            <CardActions sx={styles.cardButton}>
              <Button variant="contained" size="small" sx={styles.button}>
                Add to card
              </Button>
              <Button variant="contained" size="small" onClick={() => handleClick(elem.id)}>
                More
              </Button>
            </CardActions>
          </Card>
        );
      })}
    </Box>
  );
};
