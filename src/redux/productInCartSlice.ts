import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

type ProductInCart = {
  productInCart: string[];
};

const initialState: ProductInCart = {
  productInCart: [],
};

const productInCartSlice = createSlice({
  name: 'productInCart',
  initialState,
  reducers: {
    setProductInCart: (state, action: PayloadAction<string>) => {
      state.productInCart.push(action.payload);
    },
    clearCart: (state) => {
      state.productInCart = [];
    },
    deleteProductInCart: (state, action: PayloadAction<string>) => {
      const product = state.productInCart.indexOf(action.payload);
      state.productInCart.splice(product, 1);
    },
  },
});

export const { setProductInCart, clearCart, deleteProductInCart } = productInCartSlice.actions;

export const productInCartSelector = (state: RootState) => state.productInCart.productInCart;

export default productInCartSlice.reducer;
