import { baseApi } from 'shared/api';
import type { loginValues, SignResponseSuccess } from '../model';

export const registrationApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<SignResponseSuccess, loginValues>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = registrationApi;
