import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import '@testing-library/jest-dom';
import LoginPage from "@/pages/login/LoginPage.tsx";
import {axiosInstance} from '@/lib/axios';

// Mocks
const mockedNavigate = jest.fn();
const mockedSetAuthData = jest.fn();

// Mocking modules
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  };
});

jest.mock('@/providers/AuthContext', () => ({
  useAuth: () => ({
    setAuthData: mockedSetAuthData,
  }),
}));

jest.mock('@/lib/axios', () => ({
  axiosInstance: {
    post: jest.fn(),
  },
}));

const mockedPost = axiosInstance.post as jest.Mock;


describe('LoginPage', () => {
  beforeEach(() => {
    mockedNavigate.mockClear();
    mockedSetAuthData.mockClear();
    mockedPost.mockReset();
  });

  test('renders login form', () => {
    render(
        <MemoryRouter>
          <LoginPage/>
        </MemoryRouter>
    );

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /sign in/i})).toBeInTheDocument();
  });

  // test('handles successful login and navigation', async () => {
  //   const fakeId = 'user-123';
  //
  //   mockedPost.mockResolvedValueOnce({
  //     data: { id: fakeId },
  //     status: 200,
  //   });
  //
  //   render(
  //       <MemoryRouter>
  //         <LoginPage />
  //       </MemoryRouter>
  //   );
  //
  //   fireEvent.change(screen.getByLabelText(/email/i), {
  //     target: { value: 'test@example.com' },
  //   });
  //   fireEvent.change(screen.getByLabelText(/password/i), {
  //     target: { value: 'password123' },
  //   });
  //
  //   fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
  //
  //   await waitFor(() => {
  //     expect(mockedPost).toHaveBeenCalledWith(
  //         '/auth/login',
  //         { email: 'test@example.com', password: 'password123' },
  //         { withCredentials: true }
  //     );
  //     expect(mockedSetAuthData).toHaveBeenCalledWith(fakeId);
  //     expect(mockedNavigate).toHaveBeenCalledWith('/auth-callback');
  //   });
  // });
  test('handles successful login and navigation', async () => {
    const fakeId = 'user-123';

    mockedPost.mockResolvedValueOnce({
      data: {id: fakeId},
      status: 200,
    });

    render(
        <MemoryRouter>
          <LoginPage/>
        </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: {value: 'test@example.com'},
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: {value: 'password123'},
    });

    fireEvent.click(screen.getByRole('button', {name: /sign in/i}));

    await waitFor(() => {
      expect(mockedPost).toHaveBeenCalledWith(
          '/auth/login',
          {email: 'test@example.com', password: 'password123'},
          {withCredentials: true}
      );
      expect(mockedSetAuthData).toHaveBeenCalledWith(fakeId);
      expect(mockedNavigate).toHaveBeenCalledWith('/auth-callback');
    });
  });

  test('displays error on failed login', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
    });

    mockedPost.mockRejectedValueOnce(new Error('Invalid credentials'));

    render(
        <MemoryRouter>
          <LoginPage/>
        </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: {value: 'wrong@example.com'},
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: {value: 'wrongpass'},
    });

    fireEvent.click(screen.getByRole('button', {name: /sign in/i}));

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });

    consoleSpy.mockRestore(); // ✅ Clean up the spy
  });
});
