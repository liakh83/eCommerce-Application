import { api } from '@api/api';
import { Product } from '@schemes/productSchema';
import { ENV } from '@schemes/envSchema';

const getProductByIdApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProductById: builder.query<Product, { token: string; id: string }>({
      query: ({ token, id }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/products/${id}`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const { useGetProductByIdQuery } = getProductByIdApi;
