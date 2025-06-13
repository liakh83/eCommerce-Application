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
import CatalogPage from '@pages/CatalogPage';
import ProductPage from '@pages/ProductPage';
import { CatalogCards } from '@CatalogCards/CatalogCards';
import CartPage from '@/pages/CartPage';
import AuthGuard from '@/routers/AuthGuard';
import { AppRoutes } from '@/utils/enums/enumRoutes';
import AboutUsPage from '@/pages/AboutUsPage';

export const AppRouter = createBrowserRouter([
  {
    path: AppRoutes.ROOT,
    element: <MainLayout />,
    errorElement: <Error404 />,
    children: [
      { index: true, element: <Navigate to={`/${AppRoutes.MAIN}`} replace /> },
      { path: AppRoutes.MAIN, element: <MainPage /> },
      {
        path: AppRoutes.CATALOG,
        element: <CatalogPage />,
        children: [
          { index: true, element: <CatalogCards /> },
          { path: AppRoutes.CATEGORY, element: <CatalogCards /> },
        ],
      },
      { path: AppRoutes.ABOUT_US, element: <AboutUsPage /> },
      {
        path: AppRoutes.LOGIN,

        element: <AuthGuard requireAuth={false} />,
        children: [{ index: true, element: <LoginPage /> }],
      },
      { path: AppRoutes.CART, element: <CartPage /> },
      { path: AppRoutes.REGISTERS, element: <RegistrationPage /> },
      { path: AppRoutes.PRODUCT_ID, element: <ProductPage /> },
      {
        path: AppRoutes.PROFILE,

        element: <AuthGuard requireAuth={true} />,
        children: [
          {
            path: '',
            element: <ProfilePage />,
            children: [
              { index: true, element: <ProfileInfoForm /> },
              { path: AppRoutes.PASSWORD, element: <ProfilePasswordForm /> },
              { path: AppRoutes.ADDRESS, element: <ProfileAddressForm /> },
            ],
          },
        ],
      },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
