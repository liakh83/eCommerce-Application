import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { api } from '@api/api';
import loginReducer from '@redux/loginSlice';
import catalogReducer from '@redux/catalogSlice';
import tokenReducer from '@redux/tokenSlice';
import cartIdReducer from '@redux/cartIdSlice';
import productInCartReducer from '@redux/productInCartSlice';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  login: loginReducer,
  catalog: catalogReducer,
  token: tokenReducer,
  cartId: cartIdReducer,
  productInCart: productInCartReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['token', 'cartId', 'productInCart', 'login'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

export const persistor = persistStore(store);

export default store;

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
