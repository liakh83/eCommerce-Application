import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { IconButton, InputAdornment } from '@mui/material';
import { FC } from 'react';

interface Props {
  visible: boolean;
  onToggle: () => void;
}

export const PasswordVisibilityToggle: FC<Props> = ({ visible, onToggle }) => {
  return (
    <InputAdornment position="end">
      <IconButton aria-label={visible ? 'Hide password' : 'Show password'} onClick={onToggle}>
        {visible ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  );
};
