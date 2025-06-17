import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
    setCartId: (state, { payload }: PayloadAction<CartIdState>) => {
      state.cartId = payload.cartId;
    },
  },
});

export const { setCartId } = cartIdSlice.actions;

export default cartIdSlice.reducer;
