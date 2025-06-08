import { OneCart } from '@/utils/schemes/cartSchema';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const addCartsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    addCart: builder.query<OneCart, { token: string }>({
      query: ({ token }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/carts`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: {
          currency: 'USD',
          deleteDaysAfterLastModification: 2,
        },
      }),
    }),
  }),
});

export const { useAddCartQuery, useLazyAddCartQuery } = addCartsApi;
