import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  token: '',
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setToken: (state, { payload }: PayloadAction<{ token: string }>) => {
      state.token = payload.token;
    },
    logout: (state) => {
      state.token = '';
    },
  },
});

export const { setToken, logout } = loginSlice.actions;

export default loginSlice.reducer;
