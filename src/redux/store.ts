import { configureStore } from '@reduxjs/toolkit';
import { api } from '@api/api';
import loginReducer from '@redux/loginSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    login: loginReducer,
  },
  middleware: (getDefaulteMiddleware) => getDefaulteMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

