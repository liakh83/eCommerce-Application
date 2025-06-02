import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '@/App';
import Error404 from '@pages/Error404';
import RegistrationPage from '@pages/RegistrationPage';
import LoginPage from '@pages/LoginPage';
import MainPage from '@pages/MainPage';
import RequireLogin from '@/components/RequireLogin';
import RequireProfile from '@/components/ProfileComponents/RequireProfile';
import ProfilePage from '@/pages/ProfilePage';
import ProfileInfoForm from '@/components/ProfileComponents/ProfileInfoForm';
import ProfilePasswordForm from '@/components/ProfileComponents/ProfilePasswordForm';
import ProfileAddressForm from '@/components/ProfileComponents/ProfileAddressForm';
import CatalogPage from '@components/CatalogComponent';
import ProductPage from '@pages/ProductPage';
import { CatalogCards } from '@/components/CatalogComponent/CatalogCards/CatalogCards';

export const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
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
          { path: ':categoryName/:selectedIndex/:id', element: <CatalogCards /> },
          { path: ':categoryName/:selectedIndex/:id', element: <CatalogCards /> },
        ],
      },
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
      { path: 'product/:id', element: <ProductPage /> },
      {
        path: 'profile',
        element: (
          <RequireProfile>
            <ProfilePage />
          </RequireProfile>
        ),
        children: [
          { index: true, element: <ProfileInfoForm /> },
          { path: 'password', element: <ProfilePasswordForm /> },
          { path: 'address', element: <ProfileAddressForm /> },
        ],
      },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
