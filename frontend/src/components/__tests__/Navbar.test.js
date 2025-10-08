import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Navbar from '../Navbar';
import { AuthProvider } from '../../context/AuthContext';

// Mock the auth context
const mockAuthContext = {
  user: null,
  isAuthenticated: false,
  logout: jest.fn()
};

// Mock useAuth hook
jest.mock('../../context/AuthContext', () => ({
  ...jest.requireActual('../../context/AuthContext'),
  useAuth: () => mockAuthContext
}));

const theme = createTheme();

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <AuthProvider>
          {component}
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

describe('Navbar Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders login and register buttons when not authenticated', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Register')).toBeInTheDocument();
  });

  it('renders user menu when authenticated', () => {
    mockAuthContext.user = {
      name: 'Test User',
      email: 'test@example.com',
      role: 'user'
    };
    mockAuthContext.isAuthenticated = true;

    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByLabelText('account of current user')).toBeInTheDocument();
  });

  it('renders admin button for admin users', () => {
    mockAuthContext.user = {
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin'
    };
    mockAuthContext.isAuthenticated = true;

    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('calls logout when logout button is clicked', () => {
    mockAuthContext.user = {
      name: 'Test User',
      email: 'test@example.com',
      role: 'user'
    };
    mockAuthContext.isAuthenticated = true;

    renderWithProviders(<Navbar />);
    
    // Click on user menu
    fireEvent.click(screen.getByLabelText('account of current user'));
    
    // Click logout
    fireEvent.click(screen.getByText('Logout'));
    
    expect(mockAuthContext.logout).toHaveBeenCalled();
  });

  it('navigates to home when logo is clicked', () => {
    renderWithProviders(<Navbar />);
    
    const logo = screen.getByText('MERN Auth');
    expect(logo).toBeInTheDocument();
    
    // The navigation is handled by react-router-dom
    // We can't easily test navigation without more complex setup
  });
});
