import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { styles } from './CatalogCards.style';
import { useLoaderData } from 'react-router-dom';

type Product = {
  masterData: {
    current: {
      masterVariant: {
        sku: string;
        images: { url: string }[];
        prices: { value: { centAmount: number } }[];
      };
    };
  };
};
export const CatalogCards = () => {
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
                {elem.masterData.current.masterVariant.prices[0].value.centAmount / 100}
              </Typography>
            </CardContent>
            <CardActions sx={styles.cardButton}>
              <Button variant="contained" size="large" sx={styles.button}>
                Add to card
              </Button>
            </CardActions>
          </Card>
        );
      })}
    </Box>
  );
};
