import { Carts } from '@/utils/schemes/cartSchema';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const getCartsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCarts: builder.query<Carts, { token: string }>({
      query: ({ token }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/carts`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const { useGetCartsQuery, useLazyGetCartsQuery } = getCartsApi;
