import 'swiper/swiper-bundle.css';
import { Box, Typography, Button, IconButton } from '@mui/material';
import { styles } from './ProductPage.style';
import { useGetProductByIdQuery } from '@/api/getProductByIdApi';
import { useParams } from 'react-router-dom';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Swiper as SwiperClass } from 'swiper';
import { tokenSelector } from '@/redux/tokenSlice';
import { useSelector } from 'react-redux';
import { Prices } from '@/utils/interfaces/parametersInterfaces';
import ModalComponent from '@components/ModalComponent/ModalComponent';

const ProductPageComponent = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const token = useSelector(tokenSelector);
  const { id } = useParams<{ id: string }>();
  const { data } = useGetProductByIdQuery({ token, id: id || '' }, { skip: !id });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageUrl, setModalImageUrl] = useState('');

  if (!data) return <Typography>Loading...</Typography>;
  const images = data?.masterData.current.masterVariant.images || [];

  const handleModalOpen = (url: string) => {
    setModalImageUrl(url);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setModalImageUrl('');
    setIsModalOpen(false);
  };

  const isDiscounted = (prices: Prices) => {
    if (prices.discounted) {
      return (
        <>
          <Typography sx={styles.discount} variant="h5">
            {'$ ' + (prices.discounted.value.centAmount / 100).toFixed(2)}
          </Typography>
          <Typography variant="h5" sx={styles.price}>
            {'$ ' + (prices.value.centAmount / 100).toFixed(2)}
          </Typography>
        </>
      );
    }
    return <Typography variant="h5">{'$ ' + (prices.value.centAmount / 100).toFixed(2)}</Typography>;
  };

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
              <Box
                component={'img'}
                src={image.url}
                alt="Paella dish"
                sx={styles.imgContainer}
                onClick={() => handleModalOpen(image.url)}
              />
            </SwiperSlide>
          ))}
          <ModalComponent open={isModalOpen} onClose={handleModalClose} imageUrl={modalImageUrl} />
        </Swiper>
      </Box>
      <Box sx={styles.discountedPrice}>{isDiscounted(data.masterData.current.masterVariant.prices[0])}</Box>
      <Typography>{data?.masterData.current.description?.['en']}</Typography>
      <Button variant="contained" size="small" sx={styles.button}>
        Add to card
      </Button>
    </Box>
  );
};

export default ProductPageComponent;
