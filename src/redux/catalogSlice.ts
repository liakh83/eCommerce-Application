import { Params } from '@utils/interfaces/parametersInterfaces';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CatalogParam {
  catalogParam: Params;
}

const initialState: CatalogParam = {
  catalogParam: {
    category: '',
    sort: 'default',
    price: '',
    token: '',
    offset: 1,
    minPrice: 10000,
    maxPrice: 500000,
    search: '',
    value: 'All products',
    selectedIndex: '3',
    brand: [],
  },
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setCatalogParam: (state, action: PayloadAction<Params>) => {
      state.catalogParam = action.payload;
    },
  },
});

export const { setCatalogParam } = catalogSlice.actions;

export default catalogSlice.reducer;
