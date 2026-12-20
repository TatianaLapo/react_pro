import { TextField, InputAdornment, IconButton } from '@mui/material';
import { useFormContext, useFormState } from 'react-hook-form';
import type { RegistrationValues } from '../model';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useState } from 'react';

export const Pass = () => {
  const { control, register } = useFormContext<RegistrationValues>();
  const { errors } = useFormState({ control, name: 'pass', exact: true });
  const { ref, ...field } = register('pass', {
    deps: ['verificationPass'],
  });
  const error = errors.pass;

  const [showPassword, setShowPassword] = useState(false);
  const handleClick = () => setShowPassword(!showPassword);

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Пароль"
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
