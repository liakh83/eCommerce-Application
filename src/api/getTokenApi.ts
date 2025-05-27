import { api } from '@api/api';

const CTP_AUTH_URL = import.meta.env.VITE_CTP_AUTH_URL;
const CTP_CLIENT_ID = import.meta.env.VITE_CTP_CLIENT_ID;
const CTP_CLIENT_SECRET = import.meta.env.VITE_CTP_CLIENT_SECRET;

export const getTokenApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getToken: builder.mutation({
      query: () => ({
        url: `${CTP_AUTH_URL}/oauth/token`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: 'Basic ' + btoa(`${CTP_CLIENT_ID}:${CTP_CLIENT_SECRET}`),
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
        }),
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetTokenMutation } = getTokenApi;
