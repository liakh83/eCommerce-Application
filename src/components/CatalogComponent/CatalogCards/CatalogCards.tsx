import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { styles } from './CatalogCards.style';
import { Cards } from '@/utils/interfaces/parametersInterfaces';

export const CatalogCards = ({ cards }: Cards) => {
  return (
    <Box sx={styles.products}>
      {cards.results.map((elem, n: number) => {
        const productName = elem.masterVariant.sku;
        return (
          <Card sx={styles.basicContainer} key={n}>
            <CardMedia
              sx={styles.imgContainer}
              component="img"
              image={elem.masterVariant.images[0].url}
              alt="Paella dish"
            />
            <CardContent>
              <Typography variant="h6" sx={styles}>
                {productName.length < 35 ? productName : productName.slice(0, 35) + '...'}
              </Typography>
              <Typography variant="h5" sx={styles.price}>
                {elem.masterVariant.prices[0].value.centAmount / 100}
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
