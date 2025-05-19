import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '@/App';
import Error404 from '@pages/Error404';
import RegistrationPage from '@pages/RegistrationPage';
import LoginPage from '@pages/LoginPage';
import MainPage from '@pages/MainPage';

export const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error404 />,
    children: [
      { index: true, element: <Navigate to="/main" replace /> },
      { path: 'main', element: <MainPage /> },
      { path: 'catalog', element: <Error404 /> },
      { path: 'about_us', element: <Error404 /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'registers', element: <RegistrationPage /> },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
