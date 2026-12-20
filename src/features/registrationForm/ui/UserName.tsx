import { TextField } from '@mui/material';
import { useFormContext, useFormState } from 'react-hook-form';
import type { RegistrationValues } from '../model';

export const UserName = () => {
  const { control, register } = useFormContext<RegistrationValues>();
  const { errors } = useFormState({ control, name: 'username', exact: true });
  const { ref, ...field } = register('username');
  const error = errors.username;

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Имя пользователя"
      variant="outlined"
      error={!!error}
      helperText={error?.message}
    />
  );
};
