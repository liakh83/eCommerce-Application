import LoginForm from '@components/LoginForm';
import { AppRoutes } from '@enums/enumRoutes';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('@/hooks', () => ({
  useAppDispatch: () => vi.fn(),
  useAppSelector: () => 'mocked-token',
}));

const notifyMock = { success: vi.fn() };
vi.mock('@/utils/notifications', () => ({
  default: () => notifyMock,
}));

const loginTokensMock = vi.fn().mockResolvedValue({
  access_token: 'mocked-access-token',
});
vi.mock('@/api/getLoginTokensApi', () => ({
  useLoginTokensMutation: () => [loginTokensMock],
}));

const loginUserMock = vi.fn().mockResolvedValue({
  access_token: 'mocked-access-token',
});
vi.mock('@api/loginUserApi', () => ({
  useLoginUserMutation: () => [loginUserMock],
}));

const cartsMock = vi.fn().mockResolvedValue({
  data: {
    results: [
      {
        id: 'mocked-cart-id',
        lineItems: [{ productId: 'product-1' }, { productId: 'product-2' }],
      },
    ],
  },
});
vi.mock('@/api/getCartsApi', () => ({
  useLazyGetCartsQuery: () => [cartsMock],
}));

const Component = () => {
  return (
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path={AppRoutes.REGISTERS} element={<div>Registers Page</div>} />
      </Routes>
    </MemoryRouter>
  );
};

describe('LoginForm', () => {
  const user = userEvent.setup();

  it('should be defined', () => {
    expect(LoginForm).toBeDefined();
  });

  it('should render form fields and labels', () => {
    const { getByText, getByLabelText, getAllByLabelText, getByRole } = render(<Component />);

    const titleLoginPage = getByText(/Registered Customers/i);
    const subTitle = getByText(/If you have an account, sign in with your email address./i);
    const emailField = getByLabelText(/Email/i);
    const passwordField = getAllByLabelText(/Password/i)[0];
    const singInButton = getByRole('button', { name: /Sign in/i });
    const textRegistration = getByText(/Don`t have an account?/i);
    const linkRegistration = getByText(/Registration/i);

    expect(titleLoginPage).toBeInTheDocument();
    expect(subTitle).toBeInTheDocument();
    expect(emailField).toBeInTheDocument();
    expect(passwordField).toBeInTheDocument();
    expect(singInButton).toBeInTheDocument();
    expect(textRegistration).toBeInTheDocument();
    expect(linkRegistration).toBeInTheDocument();
  });

  it('should navigate to registration page after clicking on the link', async () => {
    const { getByText } = render(<Component />);

    await user.click(getByText(/Registration/i));
    expect(getByText(/Registers Page/i)).toBeInTheDocument();
  });
});
