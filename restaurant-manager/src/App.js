import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { KindeProvider } from '@kinde-oss/kinde-auth-react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Avatar,
  Badge,
  useMediaQuery
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  RestaurantMenu as MenuIcon,
  People as CustomersIcon,
  Campaign as CampaignIcon,
  Analytics as AnalyticsIcon,
  AccountBalance as FinanceIcon,
  Settings as SettingsIcon,
  Menu as MenuIconBurger,
  Notifications as NotificationsIcon
} from '@mui/icons-material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './components/auth/LoginPage';
import UnauthorizedPage from './components/auth/UnauthorizedPage';
import ProfileMenu from './components/auth/ProfileMenu';

// Import pages
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import MenuManagementPage from './pages/MenuManagementPage';
import CustomersPage from './pages/CustomersPage';
import CampaignsPage from './pages/CampaignsPage';
import FinancePage from './pages/FinancePage';
import SettingsPage from './pages/SettingsPage';

// Uber Eats inspired theme with South African touches
const theme = createTheme({
  palette: {
    primary: {
      main: '#06c167', // Uber Eats green
      dark: '#048a47',
      light: '#4dd68a',
    },
    secondary: {
      main: '#ff6900', // Uber orange accent
      dark: '#cc5400',
      light: '#ff8733',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#1d1d1f',
      secondary: '#6c6c70',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      color: '#1d1d1f',
    },
    h5: {
      fontWeight: 600,
      color: '#1d1d1f',
    },
    h6: {
      fontWeight: 500,
      color: '#1d1d1f',
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid #e0e0e0',
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          margin: '2px 8px',
          '&.Mui-selected': {
            backgroundColor: '#e8f5e8',
            color: '#06c167',
            '& .MuiListItemIcon-root': {
              color: '#06c167',
            },
          },
          '&:hover': {
            backgroundColor: '#f0f0f0',
          },
        },
      },
    },
  },
});

const drawerWidth = 280;

// Navigation items based on Uber Eats Manager structure
const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics' },
  { id: 'menu', label: 'Menu Management', icon: <MenuIcon />, path: '/menu' },
  { id: 'customers', label: 'Customers', icon: <CustomersIcon />, path: '/customers' },
  { id: 'campaigns', label: 'Marketing', icon: <CampaignIcon />, path: '/campaigns' },
  { id: 'finance', label: 'Financial', icon: <FinanceIcon />, path: '/finance' },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

function AppContent() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected item from current path
  const getSelectedItem = () => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') return 'dashboard';
    if (path === '/analytics') return 'analytics';
    if (path === '/menu') return 'menu';
    if (path === '/customers') return 'customers';
    if (path === '/campaigns') return 'campaigns';
    if (path === '/finance') return 'finance';
    if (path === '/settings') return 'settings';
    return 'dashboard';
  };

  const selectedItem = getSelectedItem();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };


  const handleNavigation = (itemId, path) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  // Get restaurant data from auth context
  const { organization } = useAuth();
  const restaurantInfo = {
    name: organization?.name || 'Mama\'s Kitchen',
    location: organization?.city || 'Soweto, Johannesburg',
    avatar: organization?.logo || '/images/restaurant-avatar.jpg'
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Restaurant Header */}
      <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar
            sx={{ width: 48, height: 48, mr: 2, bgcolor: '#06c167' }}
            src={restaurantInfo.avatar}
          >
            MK
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0 }}>
              {restaurantInfo.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {restaurantInfo.location}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ flex: 1, py: 2 }}>
        <List>
          {navigationItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                selected={selectedItem === item.id}
                onClick={() => handleNavigation(item.id, item.path)}
                sx={{ minHeight: 48 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.95rem',
                    fontWeight: selectedItem === item.id ? 600 : 400
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
          Kasi Eats Restaurant Manager
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
          Version 1.0.0
        </Typography>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        {/* App Bar */}
        <AppBar
          position="fixed"
          sx={{
            width: { lg: `calc(100% - ${drawerWidth}px)` },
            ml: { lg: `${drawerWidth}px` },
            bgcolor: 'white',
            color: 'text.primary',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderBottom: '1px solid #e0e0e0'
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { lg: 'none' } }}
            >
              <MenuIconBurger />
            </IconButton>

            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Restaurant Manager
            </Typography>

            {/* Notification and Profile */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton color="inherit">
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              <ProfileMenu />
            </Box>
          </Toolbar>
        </AppBar>

        {/* Sidebar Drawer */}
        <Box
          component="nav"
          sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}
        >
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: 'block', lg: 'none' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
              },
            }}
          >
            {drawer}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', lg: 'block' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: { lg: `calc(100% - ${drawerWidth}px)` },
            minHeight: '100vh',
            bgcolor: 'background.default'
          }}
        >
          <Toolbar />
          <Box sx={{ p: 3 }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/analytics"
                element={
                  <ProtectedRoute requiredPermission="view:analytics">
                    <AnalyticsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/menu"
                element={
                  <ProtectedRoute requiredPermission="manage:menu">
                    <MenuManagementPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/customers"
                element={
                  <ProtectedRoute requiredPermission="view:customers">
                    <CustomersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/campaigns"
                element={
                  <ProtectedRoute requiredPermission="manage:marketing">
                    <CampaignsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/finance"
                element={
                  <ProtectedRoute requiredPermission="view:finance">
                    <FinancePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute requiredRole="restaurant_owner">
                    <SettingsPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

function App() {
  return (
    <KindeProvider
      clientId={process.env.REACT_APP_KINDE_CLIENT_ID}
      domain={process.env.REACT_APP_KINDE_DOMAIN}
      redirectUri={process.env.REACT_APP_KINDE_REDIRECT_URI}
      logoutUri={process.env.REACT_APP_KINDE_LOGOUT_URI}
      scope="openid profile email offline_access"
      audience={process.env.REACT_APP_KINDE_AUDIENCE}
    >
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="/*" element={<AppContent />} />
          </Routes>
        </Router>
      </AuthProvider>
    </KindeProvider>
  );
}

export default App;