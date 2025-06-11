import { Box, TextField, Button, Typography, Link, IconButton, InputAdornment, Snackbar, Alert } from '@mui/material';
import { styles } from '@components/LoginForm/Login.styles';
import { Link as RouterLink } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormData, loginSchema } from '@schemes/loginSchema';
import { useLoginTokensMutation } from '@api/getLoginTokensApi';
import { useLoginUserMutation } from '@api/loginUserApi';
import { useNavigate } from 'react-router-dom';
import { setToken } from '@redux/loginSlice';
import { ErrorMessage } from '@utils/interfaces/errorMessageInterfaces';
import { setBasicToken } from '@/redux/tokenSlice';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { setCartId } from '@/redux/cartIdSlice';
import { clearCart, setProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [messageSnackbar, setMessageSnackbar] = useState('');
  const [getCarts] = useLazyGetCartsQuery();
  const [getLoginTokens] = useLoginTokensMutation();
  const [loginUser] = useLoginUserMutation();
  const navigate = useNavigate();
  const token = useAppSelector((state) => state.token.token);
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const handleTogglePassword = () => setShowPassword((prev) => !prev);
  const handleCloseSnackbar = () => setOpenSnackbar(false);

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
      navigate('/main');
    } catch (error) {
      setMessageSnackbar((error as ErrorMessage).data.message);
      setOpenSnackbar(true);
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
      <TextField
        label="Password"
        required
        placeholder="1Password$"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        sx={styles.inputSignIn}
        {...register('password')}
        error={!!errors.password}
        helperText={errors.password?.message}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleTogglePassword}>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      <Button type="submit" variant="contained" disabled={!isValid}>
        Sign in
      </Button>
      <Typography component="h3" sx={styles.titleRegular}>
        Don’t have an account?
      </Typography>
      <Link component={RouterLink} to="/registers" sx={styles.linkSignUp}>
        Registration
      </Link>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error">
          {messageSnackbar + 'Please try again or registration.'}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default LoginForm;
