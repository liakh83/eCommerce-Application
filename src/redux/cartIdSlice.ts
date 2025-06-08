import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';

type CartIdState = {
  cartId: string;
};

const initialState: CartIdState = {
  cartId: '',
};

const cartIdSlice = createSlice({
  name: 'cartId',
  initialState,
  reducers: {
    setCartId: (state, action: PayloadAction<CartIdState>) => {
      state.cartId = action.payload.cartId;
    },
  },
});

export const { setCartId } = cartIdSlice.actions;

export const cartIdSelector = (state: RootState) => state.cartId.cartId;

export default cartIdSlice.reducer;
