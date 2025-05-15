import { configureStore } from '@reduxjs/toolkit';
import api from '@api/apiClientRequests';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaulteMiddleware) => getDefaulteMiddleware().concat(api.middleware),
});
