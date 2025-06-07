import {
  Box,
  Typography,
  Button,
  Avatar,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormHelperText,
} from '@mui/material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { ProfilePasswordData, profilePasswordSchema } from '@/utils/schemes/profilePasswordSchema';
import { useChangeUserPasswordMutation } from '@/api/updateProfilePasswordApi';
import { OutletContextType } from '@/utils/interfaces/profileInterfaces';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useOutletContext } from 'react-router-dom';
import { useLoginTokensMutation } from '@api/getLoginTokensApi';
import { setToken } from '@/redux/loginSlice';
import { useDispatch } from 'react-redux';

const ProfilePasswordForm = () => {
  const { userData, token } = useOutletContext<OutletContextType>();
  const [changePassword] = useChangeUserPasswordMutation();
  const [errorMessage, setErrorMessage] = useState('');
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [successOpen, setSuccessOpen] = useState(false);
  const [loginTokens] = useLoginTokensMutation();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfilePasswordData>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
    },
    resolver: zodResolver(profilePasswordSchema),
    mode: 'onChange',
  });

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const onSubmit = async (formData: ProfilePasswordData) => {
    try {
      await changePassword({
        token,
        version: userData.version,
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      }).unwrap();
      const loginResponse = await loginTokens({
        email: userData.email,
        password: formData.newPassword,
      }).unwrap();
      dispatch(setToken({ token: loginResponse.access_token }));
      setSuccessMessage('Password updated successfully!');
      setSuccessOpen(true);
      reset();
    } catch (err: unknown) {
      let message = 'Problem with password update';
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

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={styles.boxInformProfile}>
      <Typography variant="h5" gutterBottom>
        Update my password
      </Typography>
      <Box sx={styles.avatarBox}>
        <Avatar />
        <Typography>
          {userData.firstName} {userData.lastName}
        </Typography>
      </Box>

      <FormControl sx={styles.emailAndPasswordTextField} variant="outlined" error={!!errors.currentPassword}>
        <InputLabel htmlFor="current-password">Current Password</InputLabel>
        <OutlinedInput
          id="current-password"
          type={showPassword ? 'text' : 'password'}
          {...register('currentPassword')}
          endAdornment={
            <InputAdornment position="end">
              <IconButton onClick={handleClickShowPassword} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label="Current Password"
        />
        {errors.currentPassword && <FormHelperText>{errors.currentPassword.message}</FormHelperText>}
      </FormControl>

      <FormControl sx={styles.emailAndPasswordTextField} variant="outlined" error={!!errors.newPassword}>
        <InputLabel htmlFor="new-password">New Password</InputLabel>
        <OutlinedInput
          id="new-password"
          type={showPassword ? 'text' : 'password'}
          {...register('newPassword')}
          endAdornment={
            <InputAdornment position="end">
              <IconButton onClick={handleClickShowPassword} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label="New Password"
        />
        {errors.newPassword && <FormHelperText>{errors.newPassword.message}</FormHelperText>}
      </FormControl>

      <Button type="submit" variant="contained" sx={styles.buttonBox}>
        Save
      </Button>

      <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="error" sx={styles.width100}>
          {errorMessage}
        </Alert>
      </Snackbar>
      <Snackbar open={successOpen} autoHideDuration={6000} onClose={() => setSuccessOpen(false)}>
        <Alert onClose={() => setSuccessOpen(false)} severity="success" sx={styles.width100}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfilePasswordForm;
