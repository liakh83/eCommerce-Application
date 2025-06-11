import { Box, TextField, Typography, Button, Avatar, Checkbox, FormControlLabel, MenuItem } from '@mui/material';
import { useState, useEffect, ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileAddressSchema } from '@/utils/schemes/profileAddressSchema';
import { profileAddressData } from '@/utils/schemes/profileAddressSchema';
import { checkboxContainer, style, styles } from '@components/ProfileComponents/Profile.styles';
import { useOutletContext } from 'react-router-dom';
import { OutletContextType } from '@interfaces/profileInterfaces';
import { useUpdateUserProfileMutation } from '@api/updateProfileApi';
import { mapUserAddressesToForm } from '@/utils/formMappers';
import { useNotifications } from '@toolpad/core/useNotifications';
import { ErrorMessage } from '@interfaces/errorMessageInterfaces';

const currencies = [{ value: 'USA' }, { value: 'Canada' }];

const ProfileAddressForm = () => {
  const { userData, token, refetch } = useOutletContext<OutletContextType>();
  const [isDisabled, setIsDisabled] = useState(true);
  const [updateUserProfile] = useUpdateUserProfileMutation();
  const [isShippingAddress, setIsShippingAddress] = useState(false);
  const notifications = useNotifications();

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
    defaultValues: mapUserAddressesToForm(userData),
    resolver: zodResolver(profileAddressSchema),
    mode: 'onChange',
  });
  watch('billingAddressStreet');
  watch('billingAddressCity');
  watch('billingAddressPostalCode');

  useEffect(() => {
    reset(mapUserAddressesToForm(userData));
  }, [userData, reset]);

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

  const onSubmit = async (formData: profileAddressData) => {
    try {
      await updateUserProfile({
        token,
        version: userData.version,
        actions: [
          {
            action: 'changeAddress',
            addressId: userData.addresses[0].id,
            address: {
              streetName: formData.shippingAddressStreet,
              city: formData.shippingAddressCity,
              postalCode: formData.shippingAddressPostalCode,
              country: formData.shippingAddressCountry.slice(0, 2),
            },
          },
          {
            action: 'changeAddress',
            addressId: userData.addresses[1].id,
            address: {
              streetName: formData.billingAddressStreet,
              city: formData.billingAddressCity,
              postalCode: formData.billingAddressPostalCode,
              country: formData.billingAddressCountry.slice(0, 2),
            },
          },
        ],
      }).unwrap();
      await refetch();
      setIsDisabled(true);
    } catch (error) {
      notifications.show((error as ErrorMessage).data.message + 'Problem with update.', {
        severity: 'error',
        autoHideDuration: 6000,
      });
    }
  };

  const handleToggleEdit = () => {
    if (isDisabled) {
      setIsDisabled(false);
    }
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
            sx={style(isDisabled)}
            label="Street"
            variant="outlined"
            {...register('shippingAddressStreet')}
            onChange={handleShippingAddressStreetChange}
            error={!!errors.shippingAddressStreet}
            helperText={errors.shippingAddressStreet?.message || ''}
          />
          <TextField
            sx={style(isDisabled)}
            label="City"
            variant="outlined"
            {...register('shippingAddressCity')}
            onChange={handleShippingAddressCityChange}
            error={!!errors.shippingAddressCity}
            helperText={errors.shippingAddressCity?.message || ''}
          />
          <TextField
            sx={style(isDisabled)}
            label="Postal code"
            variant="outlined"
            {...register('shippingAddressPostalCode')}
            onChange={handleShippingAddressPostalCodeChange}
            error={!!errors.shippingAddressPostalCode}
            helperText={errors.shippingAddressPostalCode?.message || ''}
          />
          <TextField
            sx={style(isDisabled)}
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
        <Box sx={checkboxContainer(isDisabled)}>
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
            sx={style(isDisabled)}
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
            sx={style(isDisabled)}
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
            sx={style(isDisabled)}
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
            sx={style(isDisabled)}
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
        <Box sx={checkboxContainer(isDisabled)}>
          <FormControlLabel
            {...register('isBillingAddressDefault')}
            control={<Checkbox />}
            label="Set Billing Address as default"
          />
        </Box>
        <Button
          type={isDisabled ? 'button' : 'submit'}
          onClick={handleToggleEdit}
          variant="contained"
          sx={styles.buttonBox}
        >
          {isDisabled ? 'Edit ✏️' : 'Double click to save 📄'}
        </Button>
      </Box>
    </Box>
  );
};

export default ProfileAddressForm;
