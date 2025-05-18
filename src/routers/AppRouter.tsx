import { createBrowserRouter } from 'react-router-dom';
import App from '@/App';
import Error404 from '@/pages/Error404';
import RegistrationPage from '@/pages/RegistrationPage';
import LoginForm from '@components/LoginForm/LoginForm';

export const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Error404 />,
    children: [
      { index: true, element: <LoginForm /> },
      { path: 'Catalog', element: <Error404 /> },
      { path: 'About_us', element: <Error404 /> },
      { path: 'Login', element: <LoginForm /> },
      { path: 'Registers', element: <RegistrationPage /> },
      { path: '*', element: <Error404 /> },
    ],
  },
]);
