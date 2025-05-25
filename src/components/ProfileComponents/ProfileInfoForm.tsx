import { Box, TextField, Typography, Button, Avatar } from '@mui/material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileInfoSchema } from '@utils/profileInfoSchema';
import { profileInfoData } from '@/utils/profileInfoSchema';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { useOutletContext } from 'react-router-dom';
import { OutletContextType } from '@interfaces/profileInterfaces';

const ProfileInfoForm = () => {
  const { userData } = useOutletContext<OutletContextType>();
  const defaultValues: profileInfoData = {
    email: userData.email,
    firstName: userData.firstName,
    lastName: userData.lastName,
    dateOfBirth: userData.dateOfBirth,
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(profileInfoSchema),
    mode: 'onChange',
  });

  const onSubmit = () => {};
  const [isDisabled, setIsDisabled] = useState(true);

  const handleToggleEdit = () => {
    setIsDisabled((prev) => !prev);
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
          {defaultValues.firstName} {defaultValues.lastName}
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
    </Box>
  );
};

export default ProfileInfoForm;
