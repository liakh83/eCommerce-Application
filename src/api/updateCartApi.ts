import { CartActions, OneCart } from '@/utils/schemes/cartSchema';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const updateCartApi = api.injectEndpoints({
  endpoints: (builder) => ({
    updateCart: builder.query<OneCart, { token: string; cartId: string; version: number; actions: CartActions[] }>({
      query: ({ token, cartId, version, actions }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/carts/${cartId}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: {
          version,
          actions,
        },
      }),
    }),
  }),
});

export const { useUpdateCartQuery, useLazyUpdateCartQuery } = updateCartApi;
