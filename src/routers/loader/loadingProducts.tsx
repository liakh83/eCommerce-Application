import { getProductTypesApi } from '@/api/getProductTypesApi';
import { getTokenApi } from '@/api/getTokenApi';
import { store } from '@/redux/store';

export async function fetchProductTypesLoader() {
  const tokenResult = await store.dispatch(getTokenApi.endpoints.getToken.initiate(null));
  const token = tokenResult.data.access_token;
  const productTypesResult = await store.dispatch(getProductTypesApi.endpoints.getProductTypes.initiate({ token }));
  const products = productTypesResult.data.results;
  return { products };
}
