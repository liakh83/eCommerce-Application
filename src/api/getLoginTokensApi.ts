import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const getLoginTokensApi = api.injectEndpoints({
  endpoints: (builder) => ({
    loginTokens: builder.mutation({
      query: ({ email, password }) => ({
        url: `${ENV.CTP_AUTH_URL}/oauth/${ENV.CTP_PROJECT_KEY}/customers/token`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${btoa(`${ENV.CTP_CLIENT_ID}:${ENV.CTP_CLIENT_SECRET}`)}`,
        },
        body: new URLSearchParams({
          grant_type: 'password',
          username: email,
          password: password,
        }),
      }),
    }),
  }),
});

export const { useLoginTokensMutation } = getLoginTokensApi;
