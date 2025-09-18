import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const MenuPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Menu Management
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Menu Management System
          </Typography>
          <Typography variant="body1" color="textSecondary">
            This page will contain the menu management interface including:
          </Typography>
          <ul>
            <li>Menu categories and items</li>
            <li>Pricing and availability management</li>
            <li>Image upload for menu items</li>
            <li>Dietary information (halal, vegetarian, etc.)</li>
            <li>Prep time estimation</li>
          </ul>
        </CardContent>
      </Card>
    </Box>
  );
};

export default MenuPage;