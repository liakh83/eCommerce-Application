import { api } from '@api/api';
import { SignUpUser } from '@interfaces/apiInterfaces';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

const loginUserApi = api.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (userInf: SignUpUser) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/me/login`,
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
  overrideExisting: false,
});

export const { useLoginUserMutation } = loginUserApi;
