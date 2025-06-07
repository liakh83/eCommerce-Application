import { Box, TextField, Typography, Button, Avatar, Snackbar, Alert } from '@mui/material';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileInfoSchema } from '@/utils/schemes/profileInfoSchema';
import { profileInfoData } from '@/utils/schemes/profileInfoSchema';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { useOutletContext } from 'react-router-dom';
import { OutletContextType } from '@interfaces/profileInterfaces';
import { useUpdateUserProfileMutation } from '@api/updateProfileApi';
import { extractErrorMessage } from '@/utils/errorHelpers';
import { mapUserInfoToForm } from '@/utils/formMappers';

const ProfileInfoForm = () => {
  const { userData, token, refetch } = useOutletContext<OutletContextType>();
  const [isDisabled, setIsDisabled] = useState(true);
  const [updateUserProfile] = useUpdateUserProfileMutation();
  const [errorMessage, setErrorMessage] = useState('');
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<profileInfoData>({
    defaultValues: mapUserInfoToForm(userData),
    resolver: zodResolver(profileInfoSchema),
    mode: 'onChange',
  });
  useEffect(() => {
    reset(mapUserInfoToForm(userData));
  }, [userData, reset]);

  const onSubmit = async (formData: profileInfoData) => {
    const actions = [];

    if (formData.firstName !== userData.firstName) {
      actions.push({ action: 'setFirstName', firstName: formData.firstName });
    }
    if (formData.lastName !== userData.lastName) {
      actions.push({ action: 'setLastName', lastName: formData.lastName });
    }
    if (formData.email !== userData.email) {
      actions.push({ action: 'changeEmail', email: formData.email });
    }
    if (formData.dateOfBirth !== userData.dateOfBirth) {
      actions.push({ action: 'setDateOfBirth', dateOfBirth: formData.dateOfBirth });
    }

    if (actions.length > 0) {
      try {
        await updateUserProfile({
          token,
          version: userData.version,
          actions,
        }).unwrap();
        await refetch();
        setIsDisabled(true);
      } catch (err: unknown) {
        setErrorMessage(extractErrorMessage(err));
        setOpen(true);
      }
    } else {
      setIsDisabled(true);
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
        <TextField
          sx={style}
          label="Email Address"
          variant="outlined"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message || ''}
        />
        <TextField
          sx={style}
          label="First Name"
          variant="outlined"
          {...register('firstName')}
          error={!!errors.firstName}
          helperText={errors.firstName?.message || ''}
        />
        <TextField
          sx={style}
          label="Last Name"
          variant="outlined"
          {...register('lastName')}
          error={!!errors.lastName}
          helperText={errors.lastName?.message || ''}
        />
        <TextField
          sx={style}
          type="date"
          label="Date of birth"
          variant="outlined"
          {...register('dateOfBirth')}
          error={!!errors.dateOfBirth}
          helperText={errors.dateOfBirth?.message || ''}
        />
        <Button onClick={handleToggleEdit} variant="contained" sx={styles.buttonBox}>
          {isDisabled ? 'Edit ✏️' : 'Save 📄'}
        </Button>
      </Box>
      <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="error" sx={styles.width100}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfileInfoForm;
