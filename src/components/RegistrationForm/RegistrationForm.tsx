import { Box, TextField, Button, MenuItem, FormControlLabel, Checkbox, Typography, Link } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChangeEvent, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { RegistrationFormData, registrationSchema } from '@/utils/schemes/registrationSchema';
import { styles } from '@components/RegistrationForm/Registration.style';
import { useNavigate } from 'react-router-dom';
import { useSignUpUserMutation } from '@api/singUpUserApi';
import { ErrorMessage } from '@interfaces/errorMessageInterfaces';
import { setToken } from '@redux/loginSlice';
import { useLoginTokensMutation } from '@api/getLoginTokensApi';
import { setBasicToken } from '@/redux/tokenSlice';
import { useLazyGetCartsQuery } from '@/api/getCartsApi';
import { setCartId } from '@/redux/cartIdSlice';
import { clearCart, setProductInCart } from '@/redux/productInCartSlice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { AppRoutes } from '@utils/enums/enumRoutes';
import { useNotifications } from '@toolpad/core/useNotifications';
import PasswordInput from '../InputComponents/PasswordInput/PasswordInput';


const currencies = [{ value: 'USA' }, { value: 'Canada' }];

const defaultValues: RegistrationFormData = {
  email: '',
  firstName: '',
  lastName: '',
  password: '',
  dateOfBirth: '',
  shippingAddressStreet: '',
  shippingAddressCity: '',
  shippingAddressPostalCode: '',
  shippingAddressCountry: 'USA',
  billingAddressStreet: '',
  billingAddressCity: '',
  billingAddressPostalCode: '',
  billingAddressCountry: 'USA',
  isShippingAddressDefault: false,
  isBillingAddressDefault: false,
};

const RegistrationForm = () => {
  const [isShippingAddress, setIsShippingAddress] = useState(false);
  const [signUpUser] = useSignUpUserMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [getLoginTokens] = useLoginTokensMutation();
  const token = useAppSelector((state) => state.token.token);
  const [getCarts] = useLazyGetCartsQuery();
  const notifications = useNotifications();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
    getValues,
  } = useForm({
    defaultValues,
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
  });

  watch('billingAddressStreet');
  watch('billingAddressCity');
  watch('billingAddressPostalCode');

  const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    setIsShippingAddress(event.target.checked);
    if (event.target.checked) {
      setValue('billingAddressCity', getValues('shippingAddressCity'));
      setValue('billingAddressPostalCode', getValues('shippingAddressPostalCode'));
      setValue('billingAddressStreet', getValues('shippingAddressStreet'));
      setValue('billingAddressCountry', getValues('shippingAddressCountry'));
      register('billingAddressPostalCode').onChange(event);
    } else {
      trigger('billingAddressPostalCode');
      trigger('billingAddressCity');
      trigger('billingAddressStreet');
      register('billingAddressPostalCode').onChange(event);
    }
  };
  const handleShippingAddressStreetChange = (e: ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressStreet').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressStreet', e.target.value);
    }
  };
  const handleShippingAddressCityChange = (e: ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressCity').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressCity', e.target.value);
    }
  };

  const handleShippingAddressPostalCodeChange = (e: ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressPostalCode').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressPostalCode', e.target.value);
    }
  };
  const handleShippingAddressCountry = (e: ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressCountry').onChange(e);
    trigger('shippingAddressPostalCode');
    if (isShippingAddress) {
      setValue('billingAddressCountry', e.target.value);
    }
  };

  const handleBillingAddressCountry = (e: ChangeEvent<HTMLInputElement>) => {
    register('billingAddressCountry').onChange(e);
    trigger('billingAddressPostalCode');
  };

  const onSubmit = (data: RegistrationFormData) => {
    const handleSignup = async () => {
      try {
        const loginResponse = await signUpUser({
          userInfData: {
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            password: data.password,
            dateOfBirth: data.dateOfBirth,
            addresses: [
              {
                streetName: data.shippingAddressStreet,
                city: data.shippingAddressCity,
                postalCode: data.shippingAddressPostalCode,
                country: data.shippingAddressCountry.slice(0, 2),
              },
              {
                streetName: data.billingAddressStreet,
                city: data.billingAddressCity,
                postalCode: data.billingAddressPostalCode,
                country: data.billingAddressCountry.slice(0, 2),
              },
            ],
          },
          userInfIsShippingDefault: data.isShippingAddressDefault
            ? {
                defaultShippingAddress: 0,
              }
            : {},
          userInfIsBillingDefault: data.isBillingAddressDefault
            ? {
                defaultBillingAddress: 1,
              }
            : {},
          token: token,
        }).unwrap();
        const loginTokens = await getLoginTokens({
          email: data.email,
          password: data.password,
        }).unwrap();
        const cart = await getCarts({ token: loginTokens.access_token });
        dispatch(setToken({ token: loginTokens.access_token }));
        dispatch(setBasicToken({ token: loginTokens.access_token }));
        dispatch(setCartId({ cartId: cart?.data?.results[0].id || '' }));
        dispatch(clearCart());
        cart?.data?.results[0].lineItems.forEach((product) => dispatch(setProductInCart(product.productId)));

        notifications.show('Registration was successful', {
          severity: 'success',
          autoHideDuration: 5000,
        });
        navigate(`/${AppRoutes.MAIN}`);
        return loginResponse;
      } catch (error) {
        notifications.show((error as ErrorMessage).data.message + 'Log in, or use a different email address.', {
          severity: 'error',
          autoHideDuration: 5000,
        });
      }
    };
    handleSignup();
  };

  return (
    <Box component="form" sx={styles.formContainer} noValidate autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h4" component="h2" sx={styles.header}>
        Registration
      </Typography>
      <Box sx={styles.basicContainer}>
        <TextField
          sx={styles.emailAndPasswordTextField}
          label="Email Address"
          variant="outlined"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message || ''}
        />
        <PasswordInput
          id="password"
          label="Password"
          name="password"
          register={register}
          error={!!errors.password}
          helperText={errors.password?.message}
          sx={styles.emailAndPasswordTextField}
        />
      </Box>
      <Typography variant="h5" component="h2" sx={styles.typographyContainer}>
        Personal Info
      </Typography>
      <Box sx={styles.basicContainerPersonalInfo}>
        <TextField
          sx={styles.personalInfoTextFields}
          label="First Name"
          variant="outlined"
          {...register('firstName')}
          error={!!errors.firstName}
          helperText={errors.firstName?.message || ''}
        />
        <TextField
          sx={styles.personalInfoTextFields}
          label="Last Name"
          variant="outlined"
          {...register('lastName')}
          error={!!errors.lastName}
          helperText={errors.lastName?.message || ''}
        />
        <TextField
          sx={styles.personalInfoTextFields}
          type="date"
          variant="outlined"
          {...register('dateOfBirth')}
          error={!!errors.dateOfBirth}
          helperText={errors.dateOfBirth?.message || ''}
        />
      </Box>
      <Typography variant="h5" component="h2" sx={styles.typographyContainer}>
        Shipping Address
      </Typography>
      <Box sx={styles.basicContainer}>
        <TextField
          sx={styles.shippingAddressTextFields}
          label="Street"
          variant="outlined"
          {...register('shippingAddressStreet')}
          onChange={handleShippingAddressStreetChange}
          error={!!errors.shippingAddressStreet}
          helperText={errors.shippingAddressStreet?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          label="City"
          variant="outlined"
          {...register('shippingAddressCity')}
          onChange={handleShippingAddressCityChange}
          error={!!errors.shippingAddressCity}
          helperText={errors.shippingAddressCity?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          label="Postal code"
          variant="outlined"
          {...register('shippingAddressPostalCode')}
          onChange={handleShippingAddressPostalCodeChange}
          error={!!errors.shippingAddressPostalCode}
          helperText={errors.shippingAddressPostalCode?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          select
          label="Country"
          variant="outlined"
          value={getValues('shippingAddressCountry')}
          {...register('shippingAddressCountry')}
          onChange={handleShippingAddressCountry}
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.value}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Box sx={styles.checkboxContainer}>
        <FormControlLabel
          {...register('isShippingAddressDefault')}
          control={<Checkbox />}
          label="Set Shipping Address as default"
        />
        <FormControlLabel
          control={<Checkbox checked={isShippingAddress} onChange={handleCheckboxChange} />}
          label="Bill to Shipping Address"
        />
      </Box>
      <Typography variant="h5" component="h2" sx={styles.typographyContainer}>
        Billing Address
      </Typography>
      <Box sx={styles.basicContainer}>
        <TextField
          sx={styles.shippingAddressTextFields}
          disabled={isShippingAddress ? true : false}
          label="Street"
          variant="outlined"
          value={isShippingAddress ? getValues('shippingAddressStreet') : getValues('billingAddressStreet')}
          {...register('billingAddressStreet')}
          error={isShippingAddress ? !!errors.shippingAddressStreet : !!errors.billingAddressStreet}
          helperText={
            isShippingAddress ? errors.shippingAddressStreet?.message || '' : errors.billingAddressStreet?.message || ''
          }
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          disabled={isShippingAddress ? true : false}
          label="City"
          variant="outlined"
          value={isShippingAddress ? getValues('shippingAddressCity') : getValues('billingAddressCity')}
          {...register('billingAddressCity')}
          error={isShippingAddress ? !!errors.shippingAddressCity : !!errors.billingAddressCity}
          helperText={
            isShippingAddress ? errors.shippingAddressCity?.message || '' : errors.billingAddressCity?.message || ''
          }
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          disabled={isShippingAddress ? true : false}
          label="Postal code"
          variant="outlined"
          value={isShippingAddress ? getValues('shippingAddressPostalCode') : getValues('billingAddressPostalCode')}
          {...register('billingAddressPostalCode')}
          error={isShippingAddress ? !!errors.shippingAddressPostalCode : !!errors.billingAddressPostalCode}
          helperText={
            isShippingAddress
              ? errors.shippingAddressPostalCode?.message || ''
              : errors.billingAddressPostalCode?.message || ''
          }
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          disabled={isShippingAddress ? true : false}
          className="country"
          select
          label="Country"
          variant="outlined"
          value={isShippingAddress ? getValues('shippingAddressCountry') : getValues('billingAddressCountry')}
          {...register('billingAddressCountry')}
          onChange={handleBillingAddressCountry}
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.value}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box sx={styles.checkboxContainer}>
        <FormControlLabel
          {...register('isBillingAddressDefault')}
          control={<Checkbox />}
          label="Set Billing Address as default"
        />
      </Box>

      <Box sx={styles.buttonContainer}>
        <Button type="submit" variant="outlined" sx={styles.buttonSignUp}>
          Registration
        </Button>
      </Box>
      <Typography component="h3" sx={styles.titleRegular}>
        Already have an account?
      </Typography>
      <Link component={RouterLink} to={`/${AppRoutes.LOGIN}`} sx={styles.linkSignIn}>
        Sign In
      </Link>
    </Box>
  );
};

export default RegistrationForm;
