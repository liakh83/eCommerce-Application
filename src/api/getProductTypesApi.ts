import { Params } from '@interfaces/parametersInterfaces';
import { api } from '@api/api';
import { ENV } from '@schemes/envSchema';

export const getProductTypesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProductTypes: builder.query({
      query: (userInf: Params) => {
        const queryParams = new URLSearchParams();
        if (userInf.sort && userInf.sort !== 'default') {
          queryParams.append('sort', `${userInf.sort}`);
        }
        if (userInf.category) {
          queryParams.append('filter.query', `productType.id:"${userInf.category}"`);
        }
        if (userInf.offset) {
          queryParams.append('offset', `${(userInf.offset - 1) * 9}`);
        }
        if (userInf.minPrice && userInf.maxPrice) {
          queryParams.append(
            'filter.query',
            `variants.price.centAmount:range (${userInf.minPrice} to ${userInf.maxPrice})`,
          );
        } else {
          queryParams.append('filter.query', `variants.price.centAmount:range (10000 to 500000)`);
        }
        if (userInf.search) {
          queryParams.append('fuzzy', `true`);
          queryParams.append('fuzzyLevel', `${userInf.search.length <= 2 ? 0 : userInf.search.length <= 5 ? 1 : 2}`);
          queryParams.append('text.en', `${userInf.search}`);
        }
        if (userInf.value === 'Sale products') {
          queryParams.append(
            'filter.query',
            `variants.prices.discounted.discount.id:"7f5f67c8-ec4a-4306-ad92-53c79ff5693d"`,
          );
        }
        if (userInf.brand.length) {
          queryParams.append(
            'filter.query',
            `variants.attributes.Brand:${userInf.brand.map((element) => `"${element}"`).join(', ')}`,
          );
        }
        return {
          url: `${ENV.CTP_API_URL}/${ENV.CTP_PROJECT_KEY}/product-projections/search?limit=9&${queryParams}`,
          method: 'GET',
          headers: {
            Authorization: `Bearer ${userInf.token}`,
          },
        };
      },
    }),
  }),
});

export const { useGetProductTypesQuery } = getProductTypesApi;
