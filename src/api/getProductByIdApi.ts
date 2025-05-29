import { api } from '@api/api';
import { Product } from '@utils/types';

const CTP_API_URL = import.meta.env.VITE_CTP_API_URL;
const CTP_PROJECT_KEY = import.meta.env.VITE_CTP_PROJECT_KEY;

const getProductByIdApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProductById: builder.query<Product, { token: string; id: string }>({
      query: ({ token, id }) => ({
        url: `${CTP_API_URL}/${CTP_PROJECT_KEY}/products/${id}`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const { useGetProductByIdQuery } = getProductByIdApi;
