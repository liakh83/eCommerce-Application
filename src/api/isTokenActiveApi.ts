import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const isTokenActiveApi = api.injectEndpoints({
  endpoints: (builder) => ({
    isTokenActive: builder.query({
      query: ({ token }) => ({
        url: `${ENV.CTP_AUTH_URL}/oauth/introspect?token=${token}`,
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

export const { useIsTokenActiveQuery, useLazyIsTokenActiveQuery } = isTokenActiveApi;
