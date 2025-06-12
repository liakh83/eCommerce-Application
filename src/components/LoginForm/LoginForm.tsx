import { Box, TextField, Button, Typography, Link } from '@mui/material';
import { styles } from './Login.styles';
import { Link as RouterLink } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormData, loginSchema } from '@schemes/loginSchema';
import { useLoginTokensMutation } from '@api/getLoginTokensApi';
import { useLoginUserMutation } from '@api/loginUserApi';
import { useNavigate } from 'react-router-dom';
import { setToken } from '@redux/loginSlice';
import { ErrorMessage } from '@utils/interfaces/errorMessageInterfaces';
import { AppRoutes } from '@utils/enums/enumRoutes';
import { useNotifications } from '@toolpad/core/useNotifications';
import PasswordInput from '@PasswordInput/PasswordInput';
import { setBasicToken } from '@/redux/tokenSlice';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { setCartId } from '@/redux/cartIdSlice';
import { clearCart, setProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';

const LoginForm = () => {
  const [getCarts] = useLazyGetCartsQuery();
  const [getLoginTokens] = useLoginTokensMutation();
  const [loginUser] = useLoginUserMutation();
  const navigate = useNavigate();
  const token = useAppSelector((state) => state.token.token);
  const notifications = useNotifications();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const customer = await loginUser({
        email: data.email,
        password: data.password,
        token: token,
      }).unwrap();

      const loginTokens = await getLoginTokens({
        email: data.email,
        password: data.password,
      }).unwrap();
      const cart = await getCarts({ token: loginTokens.access_token });
      dispatch(setBasicToken({ token: loginTokens.access_token }));
      dispatch(setToken({ token: loginTokens.access_token }));
      dispatch(setCartId({ cartId: cart?.data?.results[0].id || '' }));
      dispatch(clearCart());
      cart?.data?.results[0].lineItems.forEach((product) => dispatch(setProductInCart(product.productId)));
      void customer;
      navigate(`/${AppRoutes.MAIN}`);
    } catch (error) {
      notifications.show((error as ErrorMessage).data.message + 'Please try again or registration.', {
        severity: 'error',
        autoHideDuration: 5000,
      });
    }
  };

  return (
    <Box onSubmit={handleSubmit(onSubmit)} component="form" noValidate autoComplete="off" sx={styles.formContainer}>
      <Typography component="h3" sx={styles.titleSemiBold}>
        Registered Customers
      </Typography>
      <Typography component="h5" sx={styles.titleLight}>
        If you have an account, sign in with your email address.
      </Typography>
      <TextField
        label="Email"
        required
        placeholder="email@example.com"
        autoComplete="off"
        sx={styles.inputSignIn}
        {...register('email')}
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <PasswordInput
        id="password"
        label="Password"
        register={register}
        error={!!errors.password}
        helperText={errors.password?.message}
        sx={styles.inputSignIn}
        name="password"
      />
      <Button type="submit" variant="contained" disabled={!isValid}>
        Sign in
      </Button>
      <Typography component="h3" sx={styles.titleRegular}>
        Don’t have an account?
      </Typography>
      <Link component={RouterLink} to={`/${AppRoutes.REGISTERS}`} sx={styles.linkSignUp}>
        Registration
      </Link>
    </Box>
  );
};

export default LoginForm;
