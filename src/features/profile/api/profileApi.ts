import type { userType } from '../model/types';
import { baseApi } from 'shared/api';

export const usersApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getUsers: build.query<userType, string>({
      query: accessToken => ({
        url: '/users/me',
        headers: {
          Authorization: accessToken,
        },
      }),
      transformResponse: (response: userType) => response,
      providesTags: ['Users'],
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
