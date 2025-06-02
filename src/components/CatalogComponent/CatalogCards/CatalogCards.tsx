import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { styles } from './CatalogCards.style';
import { Cards, Prices } from '@/utils/interfaces/parametersInterfaces';
import { useNavigate, useOutletContext } from 'react-router-dom';

export const CatalogCards = () => {
  const navigate = useNavigate();
  const { data } = useOutletContext<Cards>();
  const handleClick = (id: string) => {
    navigate(`/product/${id}`);
  };
  const isDiscounted = (prices: Prices) => {
    if (prices.discounted) {
      return (
        <>
          <Typography variant="h5">{'$ ' + prices.discounted.value.centAmount / 100}</Typography>
          <Typography variant="h5" sx={styles.price}>
            {'$ ' + prices.value.centAmount / 100}
          </Typography>
          <Box sx={styles.discountedLabel}>
            {Math.round((1 - prices.discounted.value.centAmount / prices.value.centAmount) * 100) + ' %'}
          </Box>
        </>
      );
    }
    return <Typography variant="h5">{'$ ' + prices.value.centAmount / 100}</Typography>;
  };

  if (data.total === 0) {
    return <Box sx={styles.notproducts}> No products found </Box>;
  }
  return (
    <Box sx={styles.products}>
      {data.results.map((elem, n: number) => {
        const productName = elem.masterVariant.sku;
        return (
          <Card sx={styles.basicContainer} onClick={() => handleClick(elem.id)} key={n}>
            <CardMedia
              sx={styles.imgContainer}
              component="img"
              image={elem.masterVariant.images[0].url}
              alt="Paella dish"
            />
            <CardContent>
              <Typography variant="h6" sx={styles.productName}>
                {productName.length < 35 ? productName : productName.slice(0, 35) + '...'}
              </Typography>
              <Box sx={styles.discountedPrice}>{isDiscounted(elem.masterVariant.prices[0])}</Box>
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
