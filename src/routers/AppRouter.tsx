import LoginForm from '@components/LoginForm';
import { Routes, Route } from 'react-router-dom';
import RegistrationPage from '@pages/RegistrationPage';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/Catalog" element={<LoginForm />} />
      <Route path="/About_us" element={<LoginForm />} />
      <Route path="/Login" element={<LoginForm />} />
      <Route path="/Registers" element={<RegistrationPage />} />
    </Routes>
  );
};

export default AppRouter;
