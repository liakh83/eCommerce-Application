import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type LoginState = {
  token: string;
};

const initialState: LoginState = {
  token: '',
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<{ token: string }>) => {
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.token = '';
    },
  },
});

export const { setToken, logout } = loginSlice.actions;

export default loginSlice.reducer;
