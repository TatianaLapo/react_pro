import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, IconButton, TextField } from '@mui/material';
import {
  Controller,
  useFieldArray,
  useFormContext,
  useFormState,
  useWatch,
} from 'react-hook-form';
import type { RegistrationValues } from '../model';

export const Urls = () => {
  const { control, trigger } = useFormContext<RegistrationValues>();
  const {
    fields: urlsValues,
    append: urlAppend,
    remove: urlRemove,
  } = useFieldArray<RegistrationValues>({
    name: 'urls',
  });

  const { errors } = useFormState<RegistrationValues>({
    name: 'urls',
  });

  const urls = useWatch({ name: 'urls', control });

  return (
    <>
      {urlsValues.map((url, index) => (
        <Box
          key={url.id}
          sx={{ display: 'flex', mb: 2, alignItems: 'flex-start' }}
        >
          <Controller
            name={`urls.${index}.value` as const}
            control={control}
            rules={{ deps: 'urls' }}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                sx={{ mb: 2 }}
                fullWidth
                label={`URL ${index + 1}`}
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          {!!index && (
            <IconButton
              onClick={() => {
                urlRemove(index);
                void trigger('urls');
              }}
              sx={{ ml: 2, mt: '12px' }}
              color="error"
              size="small"
            >
              <DeleteIcon />
            </IconButton>
          )}
        </Box>
      ))}

      <Button
        disabled={!!errors.urls || urls.some(url => !url.value.trim())}
        onClick={() => urlAppend({ value: '' })}
        color="primary"
        sx={{ mb: 4 }}
        startIcon={<AddIcon />}
      >
        Добавить URL
      </Button>
    </>
  );
};
