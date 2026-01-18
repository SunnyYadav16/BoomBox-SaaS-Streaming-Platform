import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import '@testing-library/jest-dom';
import UnauthorizedPage from "@/pages/error-pages/UnauthorizedPage.tsx";

const mockedNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actualModule = jest.requireActual('react-router-dom');
  return {
    ...actualModule,
    useNavigate: () => mockedNavigate,
  };
});

describe('UnauthorizedPage', () => {
  beforeEach(() => {
    mockedNavigate.mockClear();
  });

  test('renders unauthorized page correctly', () => {
    render(
        <MemoryRouter>
          <UnauthorizedPage/>
        </MemoryRouter>
    );

    expect(screen.getByText('401')).toBeInTheDocument();
    expect(screen.getByText('Unauthorized')).toBeInTheDocument();
    expect(screen.getByText(/You don't have permission to access this page/i)).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /go back/i})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /back to home/i})).toBeInTheDocument();
  });

  test('navigates back when Go Back button is clicked', () => {
    render(
        <MemoryRouter>
          <UnauthorizedPage/>
        </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', {name: /go back/i}));
    expect(mockedNavigate).toHaveBeenCalledWith(-1);
  });

  test('navigates home when Back to Home button is clicked', () => {
    render(
        <MemoryRouter>
          <UnauthorizedPage/>
        </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', {name: /back to home/i}));
    expect(mockedNavigate).toHaveBeenCalledWith('/');
  });
});
