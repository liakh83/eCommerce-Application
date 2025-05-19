import { SignUpUserFull } from '@/utils/interfaces/siginUpUserInterfaces';
import { api } from '@api/api';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

const loginUserApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signUpUser: builder.mutation({
      query: (userInf: SignUpUserFull) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/me/signup`,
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
  overrideExisting: false,
});

export const { useSignUpUserMutation } = loginUserApi;
