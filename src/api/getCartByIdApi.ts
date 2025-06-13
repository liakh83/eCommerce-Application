import { OneCart } from '@/utils/schemes/cartSchema';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

const getCartByIdApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCartById: builder.query<OneCart, { token: string; cartId: string }>({
      query: ({ token, cartId }) => ({
        url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/me/carts/${cartId}`,
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ['Cart'],
    }),
  }),
});

export const { useGetCartByIdQuery, useLazyGetCartByIdQuery } = getCartByIdApi;
