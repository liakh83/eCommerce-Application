import { Box, CardMedia, Typography, Button } from '@mui/material';
import { styles } from './ProductPage.style';
import { useGetProductByIdQuery } from '@/api/getProductByIdApi';
import { useParams } from 'react-router-dom';
import { useGetTokenMutation } from '@api/getTokenApi';
import { useEffect, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';

const ProductPageComponent = () => {
  const [getToken] = useGetTokenMutation();
  const [token, setToken] = useState('');
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    getToken(null).then((res) => {
      if ('data' in res) setToken(res.data.access_token);
    });
  }, [getToken]);

  const { data } = useGetProductByIdQuery(token && id ? { token, id } : skipToken);
  if (!data) return <Typography>Загрузка...</Typography>;

  return (
    <Box sx={styles.productContainer}>
      <Typography variant="h5">{data?.masterData.current.masterVariant.sku}</Typography>
      <CardMedia
        sx={styles.imgContainer}
        component="img"
        image={data?.masterData.current.masterVariant.images[0].url}
        alt="Paella dish"
      />
      <Typography>$ {data?.masterData.current.masterVariant.prices[0].value.centAmount / 100}</Typography>
      <Typography>{data?.masterData.current.description?.['en-US']}</Typography>
      <Button variant="contained" size="small" sx={styles.button}>
        Add to card
      </Button>
    </Box>
  );
};

export default ProductPageComponent;
