import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '@layout/MainLayout';
import Error404 from '@pages/Error404';
import RegistrationPage from '@pages/RegistrationPage';
import LoginPage from '@pages/LoginPage';
import MainPage from '@pages/MainPage';
import ProfilePage from '@pages/ProfilePage';
import ProfileInfoForm from '@components/ProfileComponents/ProfileInfoForm';
import ProfilePasswordForm from '@components/ProfileComponents/ProfilePasswordForm';
import ProfileAddressForm from '@components/ProfileComponents/ProfileAddressForm';
import CatalogPage from '@components/CatalogComponent';
import ProductPage from '@pages/ProductPage';
import { CatalogCards } from '@CatalogCards/CatalogCards';
import AuthGuard from '@utils/AuthGuard';
import CardPage from '@/pages/CardPage';

export const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error404 />,
    children: [
      { index: true, element: <Navigate to="/main" replace /> },
      { path: 'main', element: <MainPage /> },
      {
        path: 'catalog',
        element: <CatalogPage />,
        children: [
          { index: true, element: <CatalogCards /> },
          { path: ':categoryName/:selectedIndex/:id', element: <CatalogCards /> },
        ],
      },
      { path: 'about_us', element: <Error404 /> },
      {
        path: 'login',
        element: <AuthGuard requireAuth={false} />,
        children: [{ index: true, element: <LoginPage /> }],
      },
      { path: 'registers', element: <RegistrationPage /> },
      { path: 'card', element: <CardPage /> },
      { path: 'product/:id', element: <ProductPage /> },
      {
        path: 'profile',
        element: <AuthGuard requireAuth={true} />,
        children: [
          {
            path: '',
            element: <ProfilePage />,
            children: [
              { index: true, element: <ProfileInfoForm /> },
              { path: 'password', element: <ProfilePasswordForm /> },
              { path: 'address', element: <ProfileAddressForm /> },
            ],
          },
        ],
      },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
