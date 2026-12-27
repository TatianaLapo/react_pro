import { TextField } from '@mui/material';
import { useFormContext, useFormState } from 'react-hook-form';
import type { RegistrationValues } from '../model';

export const Email = () => {
  const { control, register } = useFormContext<RegistrationValues>();
  const { errors } = useFormState({ control, name: 'email', exact: true });
  const { ref, ...field } = register('email');
  const error = errors.email;

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Email"
      variant="outlined"
      error={!!error}
      helperText={error?.message}
    />
  );
};
