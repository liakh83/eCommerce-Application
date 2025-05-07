import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SignUpUser } from './apiInterfaces';


const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '' }),
  endpoints: (builder) => ({
    getToken: builder.mutation({
      query: () => ({
        url: `${process.env.CTP_AUTH_URL}/oauth/token`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: 'Basic ' + btoa(`${process.env.CTP_CLIENT_ID}:${process.env.CTP_CLIENT_SECRET}`),
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
        }),
      }),
    }),
    loginUser: builder.mutation({
      query: (userInf:SignUpUser) => ({
        url: `${process.env.CTP_API_URL}/${process.env.CTP_PROJECT_KEY}/me/login`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInf.token}`,
        },
        body: JSON.stringify({
          email: userInf.email,
          password: userInf.password,
        }),
      }),
    }),
    signUpUser: builder.mutation({
      query: (userInf:SignUpUser) => ({
        url: `${process.env.CTP_API_URL}/${process.env.CTP_PROJECT_KEY}/me/signup`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInf.token}`,
        },
        body: JSON.stringify({
          email: userInf.email,
          firstName: userInf.firstName,
          lastName: userInf.lastName,
          password: userInf.password,
        }),
      }),
    }),
  }),
});

export const { useGetTokenMutation, useLoginUserMutation, useSignUpUserMutation } = api;

export default api;
