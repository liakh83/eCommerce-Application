import 'swiper/swiper-bundle.css';
import { Box, Typography, Button, IconButton, Dialog, DialogContent } from '@mui/material';
import { styles } from './ProductPage.style';
import { useGetProductByIdQuery } from '@api/getProductByIdApi';
import { useParams } from 'react-router-dom';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Swiper as SwiperClass } from 'swiper';
import { Prices } from '@utils/interfaces/parametersInterfaces';
import CloseIcon from '@mui/icons-material/Close';
import { deleteProductInCart, setProductInCart } from '@/redux/productInCartSlice';
import { useLazyUpdateCartQuery } from '@/api/updateCartApi';
import { useLazyGetCartByIdQuery } from '@/api/getCartByIdApi';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useNotifications } from '@toolpad/core/useNotifications';
import { ErrorMessage } from '@/utils/interfaces/errorMessageInterfaces';

const ProductPageComponent = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.token.token);
  const { id } = useParams<{ id: string }>();
  const { data } = useGetProductByIdQuery({ token, id: id || '' }, { skip: !id });
  const [getCartById] = useLazyGetCartByIdQuery();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const productInCart = useAppSelector((state) => state.productInCart.productInCart);
  const [updateCart] = useLazyUpdateCartQuery();
  const notifications = useNotifications();

  if (!data) return <Typography>Loading...</Typography>;
  const images = data.masterData.current.masterVariant.images || [];

  const handleModalOpen = (index: number) => {
    setModalImageIndex(index);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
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
  const addProductInCart = async (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    try {
      const cart = await getCartById({ token, cartId });
      updateCart({
        token,
        cartId,
        version: cart?.data?.version || 1,
        actions: [{ action: 'addLineItem', productId: id, variantId: 1, quantity: 1 }],
      });
      dispatch(setProductInCart(id));
      notifications.show('Product added to cart', {
        severity: 'success',
        autoHideDuration: 5000,
      });
    } catch (error) {
      notifications.show((error as ErrorMessage).data.message, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    }
  };

  const removeProductInCart = async (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    try {
      const cart = await getCartById({ token, cartId });
      const lineItemId = cart.data?.lineItems.find((product) => product.productId === id);
      updateCart({
        token,
        cartId,
        version: cart.data?.version || 1,
        actions: [{ action: 'removeLineItem', lineItemId: lineItemId?.id }],
      });
      dispatch(deleteProductInCart(id));
      notifications.show('The product has been removed from the cart', {
        severity: 'success',
        autoHideDuration: 5000,
      });
    } catch (error) {
      notifications.show((error as ErrorMessage).data.message, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    }
  };
  const buttonSelection = (id: string) => {
    if (productInCart.includes(id)) {
      return (
        <Button
          variant="contained"
          size="small"
          sx={styles.buttonRemove}
          onClick={(event) => removeProductInCart(event, id)}
        >
          Remove from cart
        </Button>
      );
    }
    return (
      <Button variant="contained" size="small" sx={styles.buttonAdd} onClick={(event) => addProductInCart(event, id)}>
        Add to cart
      </Button>
    );
  };

  return (
    <Box sx={styles.productContainer}>
      <Typography variant="h5">{data?.masterData.current.masterVariant.sku}</Typography>
      <Box sx={styles.swiperWrapper}>
        <IconButton sx={styles.arrowLeft} onClick={() => swiperRef.current?.slidePrev()}>
          <ChevronLeft sx={styles.chevronSize} />
        </IconButton>
        <IconButton sx={styles.arrowRight} onClick={() => swiperRef.current?.slideNext()}>
          <ChevronRight sx={styles.chevronSize} />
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
                onClick={() => handleModalOpen(index)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
      <Box sx={styles.discountedPrice}>{isDiscounted(data.masterData.current.masterVariant.prices[0])}</Box>
      <Typography>{data?.masterData.current.description?.['en']}</Typography>
      {buttonSelection(id || '')}
      <Dialog open={isModalOpen} onClose={handleModalClose} maxWidth="md">
        <IconButton onClick={handleModalClose} sx={styles.buttonClose} aria-label="close">
          <CloseIcon />
        </IconButton>
        <DialogContent sx={styles.content}>
          <Swiper
            modules={[Navigation]}
            navigation
            initialSlide={modalImageIndex}
            loop
            spaceBetween={50}
            slidesPerView={1}
            style={{ width: '100%', height: '100%' }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <Box component={'img'} src={image.url} alt="Paella dish" sx={styles.imgContainer} />
              </SwiperSlide>
            ))}
          </Swiper>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ProductPageComponent;
