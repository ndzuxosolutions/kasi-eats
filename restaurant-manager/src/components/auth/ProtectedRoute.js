import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

const LoadingScreen = () => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      gap: 2
    }}
  >
    <CircularProgress size={48} />
    <Typography variant="h6" color="text.secondary">
      Loading...
    </Typography>
  </Box>
);

const ProtectedRoute = ({
  children,
  requiredPermission = null,
  requiredRole = null,
  requiresManagerAccess = true
}) => {
  const { isLoading, isAuthenticated, hasPermission, hasRole, canAccessManagerApp } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiresManagerAccess && !canAccessManagerApp()) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;