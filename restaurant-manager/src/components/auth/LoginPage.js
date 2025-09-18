import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  TextField,
  Alert,
  CircularProgress,
  Divider,
  Link
} from '@mui/material';
import { Restaurant as RestaurantIcon } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const LoginPage = () => {
  const [orgCode, setOrgCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      setError('');
      await login(orgCode || null);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Failed to sign in. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setIsLoading(true);
      setError('');
      await register(orgCode || null);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Failed to create account. Please try again.');
      console.error('Register error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        backgroundImage: 'linear-gradient(135deg, #06c167 0%, #048a47 100%)'
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: 'white'
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                borderRadius: '50%',
                backgroundColor: '#06c167',
                color: 'white',
                mb: 2
              }}
            >
              <RestaurantIcon sx={{ fontSize: 40 }} />
            </Box>
            <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
              Kasi Eats
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Restaurant Manager
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Manage your restaurant business with powerful analytics and tools
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Organization Code Input */}
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              label="Restaurant Code (Optional)"
              value={orgCode}
              onChange={(e) => setOrgCode(e.target.value)}
              placeholder="Enter your restaurant organization code"
              helperText="If you have a restaurant code, enter it here. Otherwise, leave blank to see available restaurants after signing in."
              variant="outlined"
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleLogin}
              disabled={isLoading}
              sx={{
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                backgroundColor: '#06c167',
                '&:hover': {
                  backgroundColor: '#048a47'
                }
              }}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Sign In to Restaurant Manager'
              )}
            </Button>

            <Divider sx={{ my: 1 }}>
              <Typography variant="body2" color="text.secondary">
                or
              </Typography>
            </Divider>

            <Button
              fullWidth
              variant="outlined"
              size="large"
              onClick={handleRegister}
              disabled={isLoading}
              sx={{
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderColor: '#06c167',
                color: '#06c167',
                '&:hover': {
                  borderColor: '#048a47',
                  backgroundColor: 'rgba(6, 193, 103, 0.04)'
                }
              }}
            >
              Create New Account
            </Button>
          </Box>

          {/* Footer */}
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              New to Kasi Eats?{' '}
              <Link
                href="https://kasieats.com/restaurants"
                target="_blank"
                sx={{ color: '#06c167', textDecoration: 'none' }}
              >
                Learn more about our platform
              </Link>
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
              By signing in, you agree to our Terms of Service and Privacy Policy
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;