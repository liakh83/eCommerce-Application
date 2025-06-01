import 'swiper/swiper-bundle.css';
import { Box, Typography, Button, IconButton } from '@mui/material';
import { styles } from './ProductPage.style';
import { useGetProductByIdQuery } from '@/api/getProductByIdApi';
import { useParams } from 'react-router-dom';
import { useGetTokenMutation } from '@api/getTokenApi';
import { useEffect, useRef, useState } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Swiper as SwiperClass } from 'swiper';

const ProductPageComponent = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [getToken] = useGetTokenMutation();
  const [token, setToken] = useState('');
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    getToken(null).then((res) => {
      if ('data' in res) setToken(res.data.access_token);
    });
  }, [getToken]);

  const { data } = useGetProductByIdQuery(token && id ? { token, id } : skipToken);
  if (!data) return <Typography>Loading...</Typography>;

  const images = data?.masterData.current.masterVariant.images || [];
  return (
    <Box sx={styles.productContainer}>
      <Typography variant="h5">{data?.masterData.current.masterVariant.sku}</Typography>
      <Box sx={styles.swiperWrapper}>
        <IconButton sx={styles.arrowLeft} onClick={() => swiperRef.current?.slidePrev()}>
          <ChevronLeft />
        </IconButton>
        <IconButton sx={styles.arrowRight} onClick={() => swiperRef.current?.slideNext()}>
          <ChevronRight />
        </IconButton>
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop
          spaceBetween={50}
          slidesPerView={1}
          style={{ width: '100%', height: '100%' }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <Box component={'img'} src={image.url} alt='"Paella dish' sx={styles.imgContainer} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
      <Typography>$ {data?.masterData.current.masterVariant.prices[0].value.centAmount / 100}</Typography>
      <Typography>{data?.masterData.current.description?.['en-US']}</Typography>
      <Button variant="contained" size="small" sx={styles.button}>
        Add to card
      </Button>
    </Box>
  );
};

export default ProductPageComponent;
