import { api } from '@api/api';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

const updateProfilePasswordApi = api.injectEndpoints({
  endpoints: (builder) => ({
    changeUserPassword: builder.mutation({
      query: ({ token, version, currentPassword, newPassword }) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/me/password`,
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
