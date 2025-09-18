import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../../restaurant-dashboard/src/theme/theme';
import DashboardLayout from '../../../restaurant-dashboard/src/components/layout/DashboardLayout';

// Mock Kinde Auth with authenticated user
jest.mock('@kinde-oss/kinde-auth-react', () => ({
  useKindeAuth: () => ({
    isAuthenticated: true,
    isLoading: false,
    login: jest.fn(),
    logout: jest.fn(),
    user: {
      given_name: 'John',
      family_name: 'Doe',
      email: 'john.doe@example.com',
      picture: null,
    },
  }),
}));

// Helper function to render components with required providers
const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        {component}
      </ThemeProvider>
    </BrowserRouter>
  );
};

describe('DashboardLayout Component', () => {
  test('renders navigation menu items', () => {
    renderWithProviders(
      <DashboardLayout>
        <div>Test Content</div>
      </DashboardLayout>
    );
    
    // Check for navigation items
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Orders')).toBeInTheDocument();
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  test('displays Kasi Eats logo', () => {
    renderWithProviders(
      <DashboardLayout>
        <div>Test Content</div>
      </DashboardLayout>
    );
    
    expect(screen.getAllByText('Kasi Eats')[0]).toBeInTheDocument();
  });

  test('shows user profile information', () => {
    renderWithProviders(
      <DashboardLayout>
        <div>Test Content</div>
      </DashboardLayout>
    );
    
    // Click on profile icon to open menu
    const profileButton = screen.getByLabelText('account of current user');
    fireEvent.click(profileButton);
    
    // Check for user information in dropdown
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john.doe@example.com')).toBeInTheDocument();
  });

  test('renders children content', () => {
    renderWithProviders(
      <DashboardLayout>
        <div data-testid="test-content">Test Content</div>
      </DashboardLayout>
    );
    
    expect(screen.getByTestId('test-content')).toBeInTheDocument();
  });

  test('displays notifications badge', () => {
    renderWithProviders(
      <DashboardLayout>
        <div>Test Content</div>
      </DashboardLayout>
    );
    
    // Check for notifications icon (should have badge with number 3)
    const notificationButton = screen.getByRole('button', { name: /notifications/i });
    expect(notificationButton).toBeInTheDocument();
  });
});