import { baseApi } from 'shared/api';
import type { RegistrationApiValues } from '../model';
import type { SignResponseSuccess } from '../model/types';

export const registrationApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    register: builder.mutation<SignResponseSuccess, RegistrationApiValues>({
      query: credentials => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
});

export const { useRegisterMutation } = registrationApi;
