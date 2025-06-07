import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const getUserProfileApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query({
      query: (token: string) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const { useGetUserProfileQuery } = getUserProfileApi;
