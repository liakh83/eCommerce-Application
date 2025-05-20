import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '@/App';
import Error404 from '@pages/Error404';
import RegistrationPage from '@pages/RegistrationPage';
import LoginPage from '@pages/LoginPage';
import MainPage from '@pages/MainPage';
import RequireLogin from '@/components/RequireLogin';
import RequireProfile from '@/components/ProfileComponents/RequireProfile';
import ProfilePage from '@/pages/ProfilePage';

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
      {
        path: 'login',
        element: (
          <RequireLogin>
            <LoginPage />
          </RequireLogin>
        ),
      },
      { path: 'registers', element: <RegistrationPage /> },
      {
        path: 'profile',
        element: (
          <RequireProfile>
            <ProfilePage />
          </RequireProfile>
        ),
      },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
