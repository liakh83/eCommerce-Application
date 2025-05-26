import {
  Box,
  TextField,
  Typography,
  Button,
  Avatar,
  Snackbar,
  Alert,
  Checkbox,
  FormControlLabel,
  MenuItem,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileAddressSchema } from '@utils/profileAddressSchema';
import { profileAddressData } from '@utils/profileAddressSchema';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { useOutletContext } from 'react-router-dom';
import { OutletContextType } from '@interfaces/profileInterfaces';
import { useUpdateUserProfileMutation } from '@api/updateProfileApi';

const ProfileAddressForm = () => {
  const { userData, token, refetch } = useOutletContext<OutletContextType>();
  const [isDisabled, setIsDisabled] = useState(true);
  const [updateUserProfile] = useUpdateUserProfileMutation();
  const [errorMessage, setErrorMessage] = useState('');
  const [open, setOpen] = useState(false);
  const [isShippingAddress, setIsShippingAddress] = useState(false);
  const currencies = [{ value: 'USA' }, { value: 'Canada' }];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    trigger,
    watch,
    setValue,
    getValues,
  } = useForm<profileAddressData>({
    defaultValues: {
      shippingAddressStreet: userData.addresses[0].streetName,
      shippingAddressCity: userData.addresses[0].city,
      shippingAddressPostalCode: userData.addresses[0].postalCode,
      shippingAddressCountry: userData.addresses[0].country === 'US' ? 'USA' : 'Canada',
      billingAddressStreet: userData.addresses[1].streetName,
      billingAddressCity: userData.addresses[1].city,
      billingAddressPostalCode: userData.addresses[1].postalCode,
      billingAddressCountry: userData.addresses[1].country === 'US' ? 'USA' : 'Canada',
    },
    resolver: zodResolver(profileAddressSchema),
    mode: 'onChange',
  });
  watch('billingAddressStreet');
  watch('billingAddressCity');
  watch('billingAddressPostalCode');
  useEffect(() => {
    reset({
      shippingAddressStreet: userData.addresses[0].streetName,
      shippingAddressCity: userData.addresses[0].city,
      shippingAddressPostalCode: userData.addresses[0].postalCode,
      shippingAddressCountry: userData.addresses[0].country === 'US' ? 'USA' : 'Canada',
      billingAddressStreet: userData.addresses[1].streetName,
      billingAddressCity: userData.addresses[1].city,
      billingAddressPostalCode: userData.addresses[1].postalCode,
      billingAddressCountry: userData.addresses[1].country === 'US' ? 'USA' : 'Canada',
    });
  }, [userData, reset]);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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
  const handleShippingAddressStreetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressStreet').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressStreet', e.target.value);
    }
  };
  const handleShippingAddressCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressCity').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressCity', e.target.value);
    }
  };

  const handleShippingAddressPostalCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressPostalCode').onChange(e);
    if (isShippingAddress) {
      setValue('billingAddressPostalCode', e.target.value);
    }
  };
  const handleShippingAddressCountry = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('shippingAddressCountry').onChange(e);
    trigger('shippingAddressPostalCode');
    if (isShippingAddress) {
      setValue('billingAddressCountry', e.target.value);
    }
  };

  const handleBillingAddressCountry = (e: React.ChangeEvent<HTMLInputElement>) => {
    register('billingAddressCountry').onChange(e);
    trigger('billingAddressPostalCode');
  };

  const onSubmit = async (formData: profileAddressData) => {
    try {
      await updateUserProfile({
        token,
        version: userData.version,
        actions: [
          {
            action: 'setShippingAddress',
            address: [
              {
                streetName: formData.shippingAddressStreet,
                city: formData.shippingAddressCity,
                postalCode: formData.shippingAddressPostalCode,
                country: formData.shippingAddressCountry.slice(0, 2),
              },
              {
                streetName: formData.billingAddressStreet,
                city: formData.billingAddressCity,
                postalCode: formData.billingAddressPostalCode,
                country: formData.billingAddressCountry.slice(0, 2),
              },
            ],
          },
          ...(formData.isShippingAddressDefault ? [{ action: 'setDefaultShippingAddress' }] : []),
          ...(formData.isBillingAddressDefault ? [{ action: 'setDefaultBillingAddress' }] : []),
        ],
      }).unwrap();
      await refetch();
      setIsDisabled(true);
    } catch (err: unknown) {
      let message = 'Problem with update';
      if (
        typeof err === 'object' &&
        err !== null &&
        'data' in err &&
        typeof (err as { data?: unknown }).data === 'object' &&
        (err as { data?: { message?: unknown } }).data?.message &&
        typeof (err as { data?: { message?: unknown } }).data?.message === 'string'
      ) {
        message = (err as { data: { message: string } }).data.message;
      }
      setErrorMessage(message);
      setOpen(true);
    }
  };

  const handleToggleEdit = () => {
    if (isDisabled) {
      setIsDisabled(false);
    } else {
      handleSubmit(onSubmit)();
    }
  };

  const style = {
    ...styles.personalInfoTextFields,
    '& .MuiOutlinedInput-notchedOutline': {
      border: isDisabled ? 'none' : undefined,
    },
    '& .Mui-disabled .MuiOutlinedInput-notchedOutline': {
      border: 'none',
    },
    '& .MuiOutlinedInput-root': {
      backgroundColor: isDisabled ? 'transparent' : 'white',
    },
    pointerEvents: isDisabled ? 'none' : 'auto',
  };

  return (
    <Box sx={styles.boxInformProfile}>
      <Typography variant="h5" gutterBottom>
        My profile
      </Typography>
      <Box sx={styles.avatarBox}>
        <Avatar />
        <Typography>
          {userData.firstName} {userData.lastName}
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={styles.inputsInformProfile}>
        <Typography variant="h5" component="h2" sx={styles.typographyContainer}>
          Shipping Address
        </Typography>
        <Box sx={styles.basicContainer}>
          <TextField
            sx={style}
            label="Street"
            variant="outlined"
            {...register('shippingAddressStreet')}
            onChange={handleShippingAddressStreetChange}
            error={!!errors.shippingAddressStreet}
            helperText={errors.shippingAddressStreet?.message || ''}
          />
          <TextField
            sx={style}
            label="City"
            variant="outlined"
            {...register('shippingAddressCity')}
            onChange={handleShippingAddressCityChange}
            error={!!errors.shippingAddressCity}
            helperText={errors.shippingAddressCity?.message || ''}
          />
          <TextField
            sx={style}
            label="Postal code"
            variant="outlined"
            {...register('shippingAddressPostalCode')}
            onChange={handleShippingAddressPostalCodeChange}
            error={!!errors.shippingAddressPostalCode}
            helperText={errors.shippingAddressPostalCode?.message || ''}
          />
          <TextField
            sx={style}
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
            sx={style}
            disabled={isShippingAddress ? true : false}
            label="Street"
            variant="outlined"
            value={isShippingAddress ? getValues('shippingAddressStreet') : getValues('billingAddressStreet')}
            {...register('billingAddressStreet')}
            error={isShippingAddress ? !!errors.shippingAddressStreet : !!errors.billingAddressStreet}
            helperText={
              isShippingAddress
                ? errors.shippingAddressStreet?.message || ''
                : errors.billingAddressStreet?.message || ''
            }
          />
          <TextField
            sx={style}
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
            sx={style}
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
            sx={style}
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
        <Button onClick={handleToggleEdit} variant="contained" sx={styles.buttonBox}>
          {isDisabled ? 'Edit ✏️' : 'Save 📄'}
        </Button>
      </Box>
      <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="error" sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfileAddressForm;
