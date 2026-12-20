import { Box, Button, Container, Divider, Typography } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  initialsValues,
  validationSchema,
  type RegistrationValues,
} from '../model';
import { UserName } from './UserName';
import { Email } from './Email';
import { Pass } from './Pass';
import { PassVerification } from './PassVerification';
import { toast } from 'react-toastify';
import { handler, parseErrorWithZod } from 'shared/lib';
import { Urls } from './Urls';

export const RegistrationForm = () => {
  const form = useForm<RegistrationValues>({
    defaultValues: initialsValues,
    mode: 'onChange',
    resolver: zodResolver(validationSchema),
  });

  const { handleSubmit, formState, reset } = form;

  const resetHandler = () => {
    reset(initialsValues);
  };

  const submitHandler = async (values: RegistrationValues) => {
    try {
      console.log(values);
      await handler(values);
      toast.success('Форма успешно отправлена');
      reset(initialsValues);
    } catch (error) {
      toast.error(parseErrorWithZod(error).message);
    }
  };

  return (
    <FormProvider {...form}>
      <Box
        component="form"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexFlow: 'column',
        }}
        onSubmit={handleSubmit(submitHandler)}
      >
        <Typography variant="h4" sx={{ mb: 4 }}>
          Регистрация
        </Typography>
        <Container maxWidth="sm" sx={{ width: '100%' }}>
          <UserName />
          <Email />
          <Pass />
          <PassVerification />

          <Divider variant="middle" sx={{ mb: 4 }} />
          <Urls />

          <Box
            sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}
          >
            <Button
              type="button"
              variant="outlined"
              disabled={formState.isSubmitting || !formState.isDirty}
              onClick={resetHandler}
            >
              Очистить форму
            </Button>
            <Button
              loading={formState.isSubmitting}
              disabled={!formState.isValid || formState.isSubmitting}
              variant="contained"
              type="submit"
            >
              Отправить
            </Button>
          </Box>
        </Container>
      </Box>
    </FormProvider>
  );
};
