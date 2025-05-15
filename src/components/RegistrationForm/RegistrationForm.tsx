import * as React from 'react';
import {
  Box,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  Typography,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useState } from 'react';
import { registrationSchema } from '@utils/registrationSchema';
import { styles } from '@components/RegistrationForm/Registration.style';
import { useGetTokenMutation, useLoginUserMutation, useSignUpUserMutation } from '@/api/apiClientRequests';

const currencies = [{ value: 'USA' }, { value: 'Canada' }];

const RegistrationForm = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isShippingAddress, setIsShippingAddress] = useState(false);

  const [shippingPostalCode, setShippingPostalCode] = useState('');
  const [shippingStreet, setShippingStreet] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingCountry, setShippingCountry] = useState('USA');

  const [billingPostalCode, setBillingPostalCode] = useState('');
  const [billingStreet, setBillingStreet] = useState('');
  const [billingCity, setBillingCity] = useState('');
  const [billingCountry, setBillingCountry] = useState('USA');

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.checked);
    setIsShippingAddress(event.target.checked);
    if (event.target.checked) {
      setBillingPostalCode(shippingPostalCode);
      setBillingStreet(shippingStreet);
      setBillingCity(shippingCity);
      setBillingCountry(shippingCountry);
      register('billingAddressPostalCode').onChange(event);
    } else {
      setBillingPostalCode('');
      setBillingStreet('');
      setBillingCity('');
      setValue('billingAddressCity', '');
      setValue('billingAddressPostalCode', '');
      setValue('billingAddressStreet', '');
      register('billingAddressPostalCode').onChange(event);
     
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
  });
  let a = watch('billingAddressCountry');
  React.useEffect(() => {
    if (isShippingAddress) {
      setValue('billingAddressCity', shippingCity);
      setValue('billingAddressCountry', shippingCountry);
      setValue('billingAddressPostalCode', shippingPostalCode);
      setValue('billingAddressStreet', shippingStreet);
    }

    console.log('lllll', a);
  }, [isShippingAddress, setValue, shippingCity, shippingCountry, shippingPostalCode, shippingStreet, a]);

   const [getToken] = useGetTokenMutation();
    
const [signUpUser] = useSignUpUserMutation();
  const onSubmit = (data: any) => {
    console.log(data);
   
  const handleSignup = async () => {
    try {
      const tokenResponse = await getToken(null).unwrap();
      const token = tokenResponse.access_token;
      console.log(token);
      const userInf = {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        password: data.password,
        dateOfBirth:data.dateOfBirth,
        token: token,
      };
      const loginResponse = await signUpUser(userInf).unwrap();
      console.log(loginResponse);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  handleSignup()
  };

  return (
    <Box
      component="form"
      sx={styles.formContainer}
      noValidate
      autoComplete="off"
      onSubmit={handleSubmit(onSubmit)}
    >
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
        <FormControl sx={styles.emailAndPasswordTextField} variant="outlined" error={!!errors.password}>
          <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? 'text' : 'password'}
            {...register('password')}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={showPassword ? 'hide the password' : 'display the password'}
                  onClick={handleClickShowPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
          {errors.password && <FormHelperText>{errors.password.message} </FormHelperText>}
        </FormControl>
      </Box>
      <Typography variant="h5" component="h2" sx={styles.typographyContainer}>
        Personal Info
      </Typography>
      <Box sx={styles.basicContainer}>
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
          id="street"
          className="street"
          label="Street"
          variant="outlined"
          value={shippingStreet}
          {...register('shippingAddressStreet')}
          onChange={(e) => {
            register('shippingAddressStreet').onChange(e);
            setShippingStreet(e.target.value);
            if (isShippingAddress) {
              register('billingAddressStreet').onChange(e);
              setBillingStreet(e.target.value);
            }
          }}
          error={!!errors.shippingAddressStreet}
          helperText={errors.shippingAddressStreet?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          label="City"
          variant="outlined"
          value={shippingCity}
          {...register('shippingAddressCity')}
          onChange={(e) => {
            register('shippingAddressCity').onChange(e);
            setShippingCity(e.target.value);
            if (isShippingAddress) {
              register('billingAddressCity').onChange(e);
              setBillingCity(e.target.value);
            }
          }}
          error={!!errors.shippingAddressCity}
          helperText={errors.shippingAddressCity?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          label="Postal code"
          variant="outlined"
          value={shippingPostalCode}
          {...register('shippingAddressPostalCode')}
          onChange={(e) => {
            register('shippingAddressPostalCode').onChange(e);
            setShippingPostalCode(e.target.value);
            if (isShippingAddress) {
              register('billingAddressPostalCode').onChange(e);
              setBillingPostalCode(e.target.value);
            }
          }}
          error={!!errors.shippingAddressPostalCode}
          helperText={errors.shippingAddressPostalCode?.message || ''}
        />
        <TextField
          sx={styles.shippingAddressTextFields}
          select
          label="Country"
          variant="outlined"
          defaultValue="USA"
          value={shippingCountry}
          {...register('shippingAddressCountry')}
          onChange={(e) => {
            register('shippingAddressCountry').onChange(e);
            trigger('shippingAddressPostalCode');
            setShippingCountry(e.target.value);
            if (isShippingAddress) {
              setBillingCountry(e.target.value);
            }
          }}
          error={!!errors.shippingAddressCountry}
          helperText={errors.shippingAddressCountry ? errors.shippingAddressCountry.message : ''}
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
          value={isShippingAddress ? shippingStreet : billingStreet}
          {...register('billingAddressStreet')}
          onChange={(e) => {
            register('billingAddressStreet').onChange(e);
            setBillingStreet(e.target.value);
          }}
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
          value={isShippingAddress ? shippingCity : billingCity}
          {...register('billingAddressCity')}
          onChange={(e) => {
            register('billingAddressCity').onChange(e);
            setBillingCity(e.target.value);
          }}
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
          value={isShippingAddress ? shippingPostalCode : billingPostalCode}
          {...register('billingAddressPostalCode')}
          onChange={(e) => {
            register('billingAddressPostalCode').onChange(e);
            setBillingPostalCode(e.target.value);
          }}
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
          defaultValue="USA"
          value={isShippingAddress ? shippingCountry : billingCountry}
          {...register('billingAddressCountry')}
          onChange={(e) => {
            register('billingAddressCountry').onChange(e);
            trigger('billingAddressPostalCode');
            setBillingCountry(e.target.value);
          }}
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
        <Button type="submit" variant="outlined">
          Registration
        </Button>
      </Box>
    </Box>
  );
};

export default RegistrationForm;
