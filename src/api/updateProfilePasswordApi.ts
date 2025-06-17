import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const updateProfilePasswordApi = api.injectEndpoints({
  endpoints: (builder) => ({
    changeUserPassword: builder.mutation({
      query: ({ token, version, currentPassword, newPassword }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/password`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: {
          version,
          currentPassword,
          newPassword,
        },
      }),
    }),
  }),
});

export const { useChangeUserPasswordMutation } = updateProfilePasswordApi;
