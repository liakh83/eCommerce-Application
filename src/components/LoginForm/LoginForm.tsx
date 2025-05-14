import { Box, TextField, Button, Typography, Link, IconButton, InputAdornment } from '@mui/material';
import { styles } from '@components/LoginForm/Login.styles';
import { Link as RouterLink } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormData, loginSchema } from '@utils/loginSchema';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  });

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const onSubmit = (data: LoginFormData) => {
    void data;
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
      ></TextField>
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
      ></TextField>
      <Button type="submit" variant="contained" disabled={!isValid}>
        Sign in
      </Button>
      <Typography component="h3" sx={styles.titleRegular}>
        Don’t have an account?
      </Typography>
      <Link component={RouterLink} to="/signUp" sx={styles.linkSignUp}>
        Create account
      </Link>
    </Box>
  );
};

export default LoginForm;
