import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const AnalyticsPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Analytics & Reports
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Analytics Dashboard
          </Typography>
          <Typography variant="body1" color="textSecondary">
            This page will contain analytics and reporting features including:
          </Typography>
          <ul>
            <li>Sales performance charts</li>
            <li>Popular menu items analysis</li>
            <li>Customer ratings and feedback</li>
            <li>Peak hours and delivery patterns</li>
            <li>Revenue trends and forecasting</li>
          </ul>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AnalyticsPage;