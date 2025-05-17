import { api } from '@api/api';

const CTP_AUTH_URL = import.meta.env.VITE_CTP_AUTH_URL;
const CTP_CLIENT_ID = import.meta.env.VITE_CTP_CLIENT_ID;
const CTP_CLIENT_SECRET = import.meta.env.VITE_CTP_CLIENT_SECRET;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

const getLoginTokensApi = api.injectEndpoints({
  endpoints: (builder) => ({
    loginTokens: builder.mutation({
      query: ({ email, password }) => ({
        url: `${CTP_AUTH_URL}/oauth/${CTP_PROJECT_KEY}/customers/token`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${btoa(`${CTP_CLIENT_ID}:${CTP_CLIENT_SECRET}`)}`,
        },
        body: new URLSearchParams({
          grant_type: 'password',
          username: email,
          password: password,
        }),
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useLoginTokensMutation } = getLoginTokensApi;
