import { api } from '@api/api';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

export const updateProfileApi = api.injectEndpoints({
  endpoints: (builder) => ({
    updateUserProfile: builder.mutation({
      query: ({ token, version, actions }) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/me`,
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
