import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { styles } from './SwiperImage.style';
import { Box } from '@mui/material';

interface Props {
  images: { url: string }[];
  onClickImage?: (index: number) => void;
  initialSlide?: number;
  swiperRef?: React.RefObject<SwiperClass | null>;
  withNavigation?: boolean;
}

const SwiperImage = ({ images, onClickImage, initialSlide = 0, swiperRef, withNavigation = false }: Props) => {
  return (
    <Swiper
      modules={[Navigation]}
      onSwiper={(swiper) => {
        if (swiperRef) swiperRef.current = swiper;
      }}
      loop
      navigation={withNavigation}
      initialSlide={initialSlide}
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
            onClick={() => {
              if (onClickImage) onClickImage(index);
            }}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperImage;
