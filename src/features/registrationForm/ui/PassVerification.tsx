import { TextField, InputAdornment, IconButton } from '@mui/material';
import { useFormContext, useFormState } from 'react-hook-form';
import type { RegistrationValues } from '../model';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useState } from 'react';

export const PassVerification = () => {
  const { control, register } = useFormContext<RegistrationValues>();
  const { errors } = useFormState({
    control,
    name: 'verificationPass',
    exact: true,
  });
  const { ref, ...field } = register('verificationPass');
  const error = errors.verificationPass;

  const [showPassword, setShowPassword] = useState(false);
  const handleClick = () => setShowPassword(!showPassword);

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Подтверждение пароля"
      variant="outlined"
      error={!!error}
      helperText={error?.message}
      type={showPassword ? 'text' : 'password'}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton aria-label="Показать пароль" onClick={handleClick}>
                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};
