import React from 'react';
import { useKindeAuth } from '@kinde-oss/kinde-auth-react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Container,
  Stack,
  useTheme,
} from '@mui/material';
import { Restaurant, LocalPizza } from '@mui/icons-material';

const LoginPage: React.FC = () => {
  const { login } = useKindeAuth();
  const theme = useTheme();

  const handleLogin = () => {
    login();
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.secondary.main}15 100%)`,
      }}
    >
      <Container maxWidth="sm">
        <Card elevation={0} sx={{ textAlign: 'center', py: 4 }}>
          <CardContent>
            <Stack spacing={3} alignItems="center">
              {/* Logo and Branding */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocalPizza 
                  sx={{ 
                    fontSize: 40, 
                    color: theme.palette.primary.main 
                  }} 
                />
                <Typography 
                  variant="h3" 
                  component="h1" 
                  sx={{ 
                    fontWeight: 700,
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Kasi Eats
                </Typography>
              </Box>
              
              <Typography variant="h5" color="textSecondary" gutterBottom>
                Restaurant Dashboard
              </Typography>
              
              <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                Manage your restaurant orders, menu, and analytics in one place.
                Serving South African communities with pride.
              </Typography>

              {/* Login Section */}
              <Box sx={{ width: '100%', maxWidth: 300 }}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={handleLogin}
                  startIcon={<Restaurant />}
                  sx={{
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                  }}
                >
                  Sign In to Dashboard
                </Button>
                
                <Typography variant="caption" color="textSecondary" sx={{ mt: 2, display: 'block' }}>
                  Secure authentication powered by Kinde
                </Typography>
              </Box>

              {/* Features */}
              <Stack spacing={1} sx={{ mt: 4, width: '100%' }}>
                <Typography variant="body2" color="textSecondary">
                  ✓ Real-time order management
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  ✓ Menu and inventory control
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  ✓ Sales analytics and reports
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  ✓ what3words delivery precision
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;