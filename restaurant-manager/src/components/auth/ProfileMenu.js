import React, { useState } from 'react';
import {
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Avatar,
  Box,
  Chip
} from '@mui/material';
import {
  AccountCircle,
  Settings as SettingsIcon,
  Logout,
  Business as BusinessIcon
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const ProfileMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const {
    user,
    organization,
    logout,
    isRestaurantOwner,
    isRestaurantManager,
    hasPermission
  } = useAuth();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
      handleMenuClose();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getUserRole = () => {
    if (isRestaurantOwner()) return 'Owner';
    if (isRestaurantManager()) return 'Manager';
    return 'Staff';
  };

  return (
    <>
      <IconButton
        onClick={handleMenuOpen}
        color="inherit"
        sx={{ ml: 1 }}
      >
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: 'primary.main'
          }}
          src={user?.picture}
        >
          {user?.given_name?.[0] || user?.email?.[0]?.toUpperCase()}
        </Avatar>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 280,
            maxWidth: 320
          }
        }}
      >
        {/* User Info Header */}
        <Box sx={{ p: 2, pb: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                mr: 2,
                bgcolor: 'primary.main'
              }}
              src={user?.picture}
            >
              {user?.given_name?.[0] || user?.email?.[0]?.toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {user?.given_name} {user?.family_name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <Chip
              label={getUserRole()}
              size="small"
              color="primary"
              variant="outlined"
            />
            {hasPermission('manage:restaurant') && (
              <Chip
                label="Admin"
                size="small"
                color="warning"
                variant="outlined"
              />
            )}
          </Box>

          {organization && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <BusinessIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {organization.name}
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ my: 1 }} />

        {/* Menu Items */}
        <MenuItem onClick={handleMenuClose}>
          <AccountCircle sx={{ mr: 2 }} />
          Profile
        </MenuItem>

        <MenuItem onClick={handleMenuClose}>
          <SettingsIcon sx={{ mr: 2 }} />
          Account Settings
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 2 }} />
          Sign Out
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileMenu;