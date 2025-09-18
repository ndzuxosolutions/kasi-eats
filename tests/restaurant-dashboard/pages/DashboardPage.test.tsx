import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../../../restaurant-dashboard/src/theme/theme';
import DashboardPage from '../../../restaurant-dashboard/src/pages/DashboardPage';

// Helper function to render components with required providers
const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('DashboardPage Component', () => {
  test('renders greeting message', () => {
    renderWithProviders(<DashboardPage />);
    
    expect(screen.getByText('Good morning! 👋')).toBeInTheDocument();
  });

  test('displays all stat cards', () => {
    renderWithProviders(<DashboardPage />);
    
    // Check for stat card titles
    expect(screen.getByText("Today's Orders")).toBeInTheDocument();
    expect(screen.getByText("Today's Revenue")).toBeInTheDocument();
    expect(screen.getByText("Average Order")).toBeInTheDocument();
    expect(screen.getByText("Rating")).toBeInTheDocument();
  });

  test('shows mock statistics values', () => {
    renderWithProviders(<DashboardPage />);
    
    // Check for specific values (based on mock data)
    expect(screen.getByText('24')).toBeInTheDocument(); // Today's orders
    expect(screen.getByText('R2450.00')).toBeInTheDocument(); // Revenue
    expect(screen.getByText('R102.00')).toBeInTheDocument(); // Average order
    expect(screen.getByText('4.6')).toBeInTheDocument(); // Rating
  });

  test('displays recent orders section', () => {
    renderWithProviders(<DashboardPage />);
    
    expect(screen.getByText('Recent Orders')).toBeInTheDocument();
    
    // Check for mock order numbers
    expect(screen.getByText('KE-001234')).toBeInTheDocument();
    expect(screen.getByText('KE-001235')).toBeInTheDocument();
    expect(screen.getByText('KE-001236')).toBeInTheDocument();
  });

  test('shows quick actions section', () => {
    renderWithProviders(<DashboardPage />);
    
    expect(screen.getByText('Quick Actions')).toBeInTheDocument();
    expect(screen.getByText('Update Operating Hours')).toBeInTheDocument();
    expect(screen.getByText('Delivery Settings')).toBeInTheDocument();
  });

  test('displays South African currency formatting', () => {
    renderWithProviders(<DashboardPage />);
    
    // Check for ZAR currency formatting
    const revenueElements = screen.getAllByText(/R\d+\.\d{2}/);
    expect(revenueElements.length).toBeGreaterThan(0);
    
    // Check for subtitle mentioning South African Rand
    expect(screen.getByText('South African Rand')).toBeInTheDocument();
  });

  test('displays order status chips with correct labels', () => {
    renderWithProviders(<DashboardPage />);
    
    // Check for order status chips
    expect(screen.getByText('Preparing')).toBeInTheDocument();
    expect(screen.getByText('Ready')).toBeInTheDocument();
    expect(screen.getByText('Accepted')).toBeInTheDocument();
  });
});