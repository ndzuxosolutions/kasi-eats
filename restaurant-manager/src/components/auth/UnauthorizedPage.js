import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper
} from '@mui/material';
import { NoAccounts as NoAccountsIcon } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const UnauthorizedPage = () => {
  const navigate = useNavigate();
  const { logout, user, organization } = useAuth();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#f8f9fa'
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: 3
          }}
        >
          <NoAccountsIcon
            sx={{
              fontSize: 80,
              color: 'warning.main',
              mb: 2
            }}
          />

          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Access Denied
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            You don't have permission to access the Restaurant Manager application.
          </Typography>

          {user && (
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.100', borderRadius: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Signed in as: <strong>{user.email}</strong>
              </Typography>
              {organization && (
                <Typography variant="body2" color="text.secondary">
                  Organization: <strong>{organization.name}</strong>
                </Typography>
              )}
            </Box>
          )}

          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            To access this application, you need one of the following roles:
            <br />
            • Restaurant Owner
            <br />
            • Restaurant Manager
            <br />
            <br />
            Please contact your administrator to request access.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="outlined"
              onClick={handleGoBack}
            >
              Go Back
            </Button>
            <Button
              variant="contained"
              onClick={handleLogout}
              sx={{
                backgroundColor: '#06c167',
                '&:hover': {
                  backgroundColor: '#048a47'
                }
              }}
            >
              Sign Out
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default UnauthorizedPage;