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
import { Urls } from './Urls';
import { useRegisterMutation } from '../api/registrationApi';
import { useAuthContext } from 'shared/model/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { parseMessageFromErrorWithZod } from 'shared/lib/common';

export const RegistrationForm = () => {
  const form = useForm<RegistrationValues>({
    defaultValues: initialsValues,
    mode: 'onChange',
    resolver: zodResolver(validationSchema),
  });

  const { handleSubmit, formState, reset } = form;
  const [registerUser, { isLoading }] = useRegisterMutation();

  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const resetHandler = () => {
    reset(initialsValues);
  };

  const submitHandler = async (values: RegistrationValues) => {
    try {
      const response = await registerUser({
        name: values.username,
        email: values.email,
        password: values.pass,
      }).unwrap();

      if ('user' in response) {
        login({
          refreshToken: '',
          accessToken: response.accessToken,
          userId: response.user.id,
          name: response.user.email,
        });

        navigate(location?.state?.from || '/profile');
      }
    } catch (error) {
      toast.error(
        parseMessageFromErrorWithZod(
          error,
          'Неизвестная ошибка при аунтефикации'
        )
      );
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
              loading={isLoading}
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
