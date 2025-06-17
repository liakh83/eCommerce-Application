import Form404 from '@components/Form404/Form404';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { userEvent } from '@testing-library/user-event';
import { AppRoutes } from '@enums/enumRoutes';

vi.mock('lottie-react', () => ({
  default: () => <div>LottieMock</div>,
}));

const Component = () => {
  return (
    <MemoryRouter initialEntries={['/404']}>
      <Routes>
        <Route path="/404" element={[<Form404 />]} />
        <Route path={AppRoutes.ROOT} element={<div>Main Page</div>} />
        <Route path={AppRoutes.CATALOG} element={<div>Catalog Page</div>} />
      </Routes>
    </MemoryRouter>
  );
};

describe('Form404', () => {
  const user = userEvent.setup();

  it('should be defined', () => {
    expect(Form404).toBeDefined();
  });

  it('should be render correctly', () => {
    const { getByText } = render(<Component />);

    const linkMainPage = getByText(/go to main page/i);
    const linkCatalog = getByText(/go to catalog/i);

    expect(linkMainPage).toBeInTheDocument();
    expect(linkCatalog).toBeInTheDocument();
  });

  it('should be redirected to main page after clicking on the link', async () => {
    const { getByText } = render(<Component />);

    await user.click(getByText(/go to main page/i));
    expect(getByText(/main page/i)).toBeInTheDocument();
  });

  it('should be redirected to catalog page after clicking on the link', async () => {
    const { getByText } = render(<Component />);

    await user.click(getByText(/go to catalog/i));
    expect(getByText(/catalog page/i)).toBeInTheDocument();
  });
});
