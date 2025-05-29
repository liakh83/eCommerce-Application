import { SignUpUser } from '@/utils/interfaces/apiInterfaces';
import { api } from '@api/api';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

export const getProductTypesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProductTypes: builder.mutation({
      query: (userInf: SignUpUser) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/products?limit=5`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${userInf.token}`,
        },
      }),
    }),
  }),
});

export const { useGetProductTypesMutation } = getProductTypesApi;
