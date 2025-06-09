import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const getBasicTokenApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBasicTokenApi: builder.query({
      query: () => ({
        url: `${ENV.CTP_AUTH_URL}/oauth/${ENV.CTP_PROJECT_KEY}/anonymous/token`,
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

export const { useGetBasicTokenApiQuery, useLazyGetBasicTokenApiQuery } = getBasicTokenApi;
