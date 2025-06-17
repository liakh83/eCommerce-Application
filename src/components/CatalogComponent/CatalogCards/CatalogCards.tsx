import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { styles } from './CatalogCards.style';
import { Cards, Prices } from '@utils/interfaces/parametersInterfaces';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useLazyGetCartByIdQuery } from '@/api/getCartByIdApi';
import { useLazyUpdateCartQuery } from '@/api/updateCartApi';
import { setProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { AppRoutes } from '@utils/enums/enumRoutes';
import { useNotifications } from '@toolpad/core/useNotifications';
import { ErrorMessage } from '@/utils/interfaces/errorMessageInterfaces';
import { useGetCartByIdQuery } from '@/api/getCartByIdApi';

export const CatalogCards = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data, isFetching } = useOutletContext<Cards>();
  const [getCartById] = useLazyGetCartByIdQuery();
  const [updateCart] = useLazyUpdateCartQuery();
  const cartId = useAppSelector((state) => state.cartId.cartId);
  const token = useAppSelector((state) => state.token.token);
  const productInCart = useAppSelector((state) => state.productInCart.productInCart);
  const notifications = useNotifications();
  const { refetch } = useGetCartByIdQuery({ token, cartId }, { refetchOnMountOrArgChange: true });

  const handleClick = (id: string) => {
    navigate(`/${AppRoutes.PRODUCT}/${id}`);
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

  const addProductInCart = async (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    try {
      const cart = await getCartById({ token, cartId });
      await updateCart({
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
      await refetch();
    } catch (error) {
      notifications.show((error as ErrorMessage).data.message, {
        severity: 'error',
        autoHideDuration: 5000,
      });
    }
  };
  if (isFetching) {
    return <Box sx={styles.notProducts}> Loading... </Box>;
  }

  if (data.total === 0) {
    return <Box sx={styles.notProducts}> No products found </Box>;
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
            <CardActions>
              <Button
                variant="contained"
                size="small"
                sx={styles.button}
                disabled={productInCart.includes(elem.id)}
                onClick={(event) => addProductInCart(event, elem.id)}
              >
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
