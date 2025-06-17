import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const updateProfileApi = api.injectEndpoints({
  endpoints: (builder) => ({
    updateUserProfile: builder.mutation({
      query: ({ token, version, actions }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: {
          version,
          actions,
        },
      }),
    }),
  }),
});

export const { useUpdateUserProfileMutation } = updateProfileApi;
