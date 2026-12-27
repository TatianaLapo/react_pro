import { Box, Button, Container, Typography } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { initialsValues, validationSchema, type loginValues } from '../model';
import { Email } from './Email';
import { Pass } from './Pass';
import { toast } from 'react-toastify';
import { useLoginMutation } from '../api/loginApi';
import { useAuthContext } from 'shared/model/authContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { parseMessageFromErrorWithZod } from 'shared/lib/common';

export const LoginForm = () => {
  const form = useForm<loginValues>({
    defaultValues: initialsValues,
    mode: 'onChange',
    resolver: zodResolver(validationSchema),
  });

  const { handleSubmit, formState, reset } = form;
  const [loginUser, { isLoading }] = useLoginMutation();

  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const resetHandler = () => {
    reset(initialsValues);
  };

  const submitHandler = async (values: loginValues) => {
    try {
      const response = await loginUser(values).unwrap();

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
          Вход
        </Typography>
        <Container maxWidth="sm" sx={{ width: '100%' }}>
          <Email />
          <Pass />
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
              Войти
            </Button>
          </Box>
        </Container>
      </Box>
    </FormProvider>
  );
};
