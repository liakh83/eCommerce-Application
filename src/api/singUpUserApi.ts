import { SignUpUserFull } from '@/utils/interfaces/signUpUserInterfaces';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const loginUserApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signUpUser: builder.mutation({
      query: (userInf: SignUpUserFull) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/signup`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInf.token}`,
        },
        body: {
          ...userInf.userInfData,
          ...userInf.userInfIsShippingDefault,
          ...userInf.userInfIsBillingDefault,
        },
      }),
    }),
  }),
});

export const { useSignUpUserMutation } = loginUserApi;
