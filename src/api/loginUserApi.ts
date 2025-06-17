import { api } from '@api/api';
import { SignUpUser } from '@schemes/loginSchema';
import { ENV } from '@schemes/envSchema';

const loginUserApi = api.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userInf: SignUpUser) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/login`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInf.token}`,
        },
        body: {
          email: userInf.email,
          password: userInf.password,
        },
      }),
    }),
  }),
});

export const { useLoginUserMutation } = loginUserApi;
