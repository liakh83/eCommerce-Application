import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/index.scss';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './services/store';
import { AppRouter } from './routers/AppRouter';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root container not found');
}

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={AppRouter} />
    </Provider>
  </React.StrictMode>,
);
