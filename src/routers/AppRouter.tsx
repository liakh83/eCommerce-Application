import Error404 from '@/pages/Error404';
import RegistrationPage from '@/pages/RegistrationPage';
import LoginForm from '@components/LoginForm/LoginForm';
import { Routes, Route } from 'react-router-dom';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/Catalog" element={<LoginForm />} />
      <Route path="/About_us" element={<LoginForm />} />
      <Route path="/Login" element={<LoginForm />} />
      <Route path="/Registers" element={<RegistrationPage />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
};

export default AppRouter;
