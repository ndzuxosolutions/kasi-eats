import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const SettingsPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Restaurant Settings
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Settings & Configuration
          </Typography>
          <Typography variant="body1" color="textSecondary">
            This page will contain restaurant settings including:
          </Typography>
          <ul>
            <li>Restaurant profile information</li>
            <li>Operating hours configuration</li>
            <li>Delivery radius and fees</li>
            <li>Payment method settings</li>
            <li>Notification preferences</li>
            <li>Staff management</li>
          </ul>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SettingsPage;