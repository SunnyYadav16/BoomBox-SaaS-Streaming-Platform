import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import '@testing-library/jest-dom';
import NotFoundPage from "@/pages/error-pages/NotFoundPage.tsx";

const mockedNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedNavigate
  };
});

describe('NotFoundPage', () => {
  beforeEach(() => {
    mockedNavigate.mockClear();
  });

  test('renders 404 not found page content correctly', () => {
    render(
        <MemoryRouter>
          <NotFoundPage/>
        </MemoryRouter>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    expect(screen.getByText(/Looks like this track got lost in the shuffle/i)).toBeInTheDocument();

    expect(screen.getByRole('button', {name: /go back/i})).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /back to home/i})).toBeInTheDocument();
  });

  test('navigates back when "Go Back" button is clicked', () => {
    render(
        <MemoryRouter>
          <NotFoundPage/>
        </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', {name: /go back/i}));
    expect(mockedNavigate).toHaveBeenCalledWith(-1);
  });

  test('navigates home when "Back to Home" button is clicked', () => {
    render(
        <MemoryRouter>
          <NotFoundPage/>
        </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', {name: /back to home/i}));
    expect(mockedNavigate).toHaveBeenCalledWith('/');
  });
});
