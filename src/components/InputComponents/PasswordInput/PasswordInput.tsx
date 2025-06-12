import { PasswordVisibilityToggle } from '@/UI/passwordVisibilityToggle/PasswordVisibilityToggle';
import { FormControl, FormHelperText, InputLabel, OutlinedInput } from '@mui/material';
import { useState } from 'react';
import { FieldValues, Path, UseFormRegister } from 'react-hook-form';

interface Props<T extends FieldValues> {
  id: string;
  label: string;
  sx: object;
  name: Path<T>;
  register: UseFormRegister<T>;
  error: boolean;
  helperText?: string;
}

const PasswordInput = <T extends FieldValues>({ id, label, sx, name, error, register, helperText }: Props<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <FormControl sx={sx} variant="outlined" error={error}>
      <InputLabel htmlFor={id}>{label}</InputLabel>
      <OutlinedInput
        id={id}
        label={label}
        type={showPassword ? 'text' : 'password'}
        endAdornment={<PasswordVisibilityToggle visible={showPassword} onToggle={handleClickShowPassword} />}
        {...register(name)}
      />
      {error && helperText && <FormHelperText>{helperText} </FormHelperText>}
    </FormControl>
  );
};

export default PasswordInput;
