import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type TokenState = {
  token: string;
};

const initialState: TokenState = {
  token: '',
};

const tokenSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    setBasicToken: (state, action: PayloadAction<TokenState>) => {
      state.token = action.payload.token;
    },
  },
});

export const { setBasicToken } = tokenSlice.actions;

export default tokenSlice.reducer;
