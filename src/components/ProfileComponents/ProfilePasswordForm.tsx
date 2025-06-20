import { Box, Typography, Button, Avatar } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { styles } from '@components/ProfileComponents/Profile.styles';
import { ProfilePasswordData, profilePasswordSchema } from '@/utils/schemes/profilePasswordSchema';
import { useChangeUserPasswordMutation } from '@/api/updateProfilePasswordApi';
import { OutletContextType } from '@/utils/interfaces/profileInterfaces';
import { useOutletContext } from 'react-router-dom';
import { useLoginTokensMutation } from '@api/getLoginTokensApi';
import { setToken } from '@/redux/loginSlice';
import { useAppDispatch } from '@/hooks';
import { ErrorMessage } from '@/utils/interfaces/errorMessageInterfaces';
import PasswordInput from '../InputComponents/PasswordInput/PasswordInput';
import useNotify from '@/utils/notifications';

const ProfilePasswordForm = () => {
  const { userData, token } = useOutletContext<OutletContextType>();
  const [changePassword] = useChangeUserPasswordMutation();
  const [loginTokens] = useLoginTokensMutation();
  const dispatch = useAppDispatch();
  const notify = useNotify();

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
      notify.success('Registration was successful');
      reset();
    } catch (error) {
      const message = (error as ErrorMessage).data.message ?? 'Unknown error occurred';
      notify.error(`${message} Problem with password update.`);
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
      <PasswordInput
        id="current-password"
        label="Current-password"
        register={register}
        error={!!errors.currentPassword}
        helperText={errors.currentPassword?.message}
        sx={styles.emailAndPasswordTextField}
        name="currentPassword"
      />
      <PasswordInput
        id="new-password"
        label="New Password"
        register={register}
        error={!!errors.newPassword}
        helperText={errors.newPassword?.message}
        sx={styles.emailAndPasswordTextField}
        name="newPassword"
      />
      <Button type="submit" variant="contained" sx={styles.buttonBox}>
        Save
      </Button>
    </Box>
  );
};

export default ProfilePasswordForm;
