import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

export const getTokenApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getToken: builder.mutation({
      query: () => ({
        url: `${ENV.CTP_AUTH_URL}/oauth/token`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: 'Basic ' + btoa(`${ENV.CTP_CLIENT_ID}:${ENV.CTP_CLIENT_SECRET}`),
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
        }),
      }),
    }),
  }),
});

export const { useGetTokenMutation } = getTokenApi;
