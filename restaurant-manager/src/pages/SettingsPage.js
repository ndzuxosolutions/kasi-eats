import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Divider,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Camera as CameraIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Language as LanguageIcon,
  Payment as PaymentIcon,
  LocationOn as LocationIcon,
  Restaurant as RestaurantIcon,
  Schedule as ScheduleIcon,
  Receipt as ReceiptIcon
} from '@mui/icons-material';

const SettingsPage = () => {
  const [editMode, setEditMode] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');

  // Mock restaurant settings data
  const [restaurantData, setRestaurantData] = useState({
    name: "Mama's Kitchen",
    description: "Authentic South African cuisine serving traditional dishes with a modern twist",
    phone: "+27 11 123 4567",
    email: "info@mamaskitchen.co.za",
    address: "123 Main Street, Soweto, Johannesburg",
    what3words: "plans.backer.toned",
    cuisine: "South African Traditional",
    priceRange: "affordable",
    deliveryRadius: "15",
    minimumOrder: "50.00",
    deliveryFee: "25.00",
    freeDeliveryThreshold: "150.00"
  });

  const [operatingHours, setOperatingHours] = useState([
    { day: 'Monday', open: '09:00', close: '22:00', closed: false },
    { day: 'Tuesday', open: '09:00', close: '22:00', closed: false },
    { day: 'Wednesday', open: '09:00', close: '22:00', closed: false },
    { day: 'Thursday', open: '09:00', close: '22:00', closed: false },
    { day: 'Friday', open: '09:00', close: '23:00', closed: false },
    { day: 'Saturday', open: '10:00', close: '23:00', closed: false },
    { day: 'Sunday', open: '10:00', close: '21:00', closed: false }
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    orderNotifications: true,
    promotionAlerts: true,
    customerFeedback: true,
    systemUpdates: false,
    weeklyReports: true,
    lowStockAlerts: true,
    deliveryUpdates: true
  });

  const [paymentSettings, setPaymentSettings] = useState({
    payfast: { enabled: true, merchantId: 'MF_123456' },
    peach: { enabled: true, entityId: 'PE_789012' },
    cash: { enabled: true },
    cardOnDelivery: { enabled: false }
  });

  const handleSave = () => {
    setEditMode(false);
    // In real app, this would save to backend
    console.log('Settings saved');
  };

  const handleOpenDialog = (type) => {
    setDialogType(type);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDialogType('');
  };

  const handleNotificationChange = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleHoursChange = (dayIndex, field, value) => {
    const updatedHours = [...operatingHours];
    updatedHours[dayIndex][field] = value;
    setOperatingHours(updatedHours);
  };

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
            Restaurant Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your restaurant profile, operating hours, and preferences
          </Typography>
        </Box>
        <Button
          variant={editMode ? "contained" : "outlined"}
          startIcon={editMode ? <SaveIcon /> : <EditIcon />}
          onClick={editMode ? handleSave : () => setEditMode(true)}
        >
          {editMode ? 'Save Changes' : 'Edit Settings'}
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Restaurant Profile */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ mb: 3 }}>
            <CardHeader
              title="Restaurant Profile"
              avatar={
                <Avatar sx={{ bgcolor: '#06c167' }}>
                  <RestaurantIcon />
                </Avatar>
              }
              action={
                <IconButton>
                  <CameraIcon />
                </IconButton>
              }
            />
            <CardContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Restaurant Name"
                    value={restaurantData.name}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, name: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth disabled={!editMode}>
                    <InputLabel>Cuisine Type</InputLabel>
                    <Select
                      value={restaurantData.cuisine}
                      label="Cuisine Type"
                      onChange={(e) => setRestaurantData({...restaurantData, cuisine: e.target.value})}
                    >
                      <MenuItem value="South African Traditional">South African Traditional</MenuItem>
                      <MenuItem value="African Fusion">African Fusion</MenuItem>
                      <MenuItem value="International">International</MenuItem>
                      <MenuItem value="Fast Food">Fast Food</MenuItem>
                      <MenuItem value="Vegetarian">Vegetarian</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    multiline
                    rows={3}
                    value={restaurantData.description}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, description: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={restaurantData.phone}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, phone: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    value={restaurantData.email}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, email: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={8}>
                  <TextField
                    fullWidth
                    label="Physical Address"
                    value={restaurantData.address}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, address: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="what3words Address"
                    value={restaurantData.what3words}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, what3words: e.target.value})}
                    helperText="For township deliveries"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Delivery Settings */}
          <Card sx={{ mb: 3 }}>
            <CardHeader
              title="Delivery Settings"
              avatar={
                <Avatar sx={{ bgcolor: '#ff6900' }}>
                  <LocationIcon />
                </Avatar>
              }
            />
            <CardContent>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Delivery Radius (km)"
                    type="number"
                    value={restaurantData.deliveryRadius}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, deliveryRadius: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Minimum Order Amount (R)"
                    type="number"
                    value={restaurantData.minimumOrder}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, minimumOrder: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Delivery Fee (R)"
                    type="number"
                    value={restaurantData.deliveryFee}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, deliveryFee: e.target.value})}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Free Delivery Threshold (R)"
                    type="number"
                    value={restaurantData.freeDeliveryThreshold}
                    disabled={!editMode}
                    onChange={(e) => setRestaurantData({...restaurantData, freeDeliveryThreshold: e.target.value})}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Operating Hours */}
          <Card>
            <CardHeader
              title="Operating Hours"
              avatar={
                <Avatar sx={{ bgcolor: '#1976d2' }}>
                  <ScheduleIcon />
                </Avatar>
              }
            />
            <CardContent>
              {operatingHours.map((schedule, index) => (
                <Box key={schedule.day} sx={{ mb: 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={3}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {schedule.day}
                      </Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <TextField
                        fullWidth
                        type="time"
                        value={schedule.open}
                        disabled={!editMode || schedule.closed}
                        size="small"
                        onChange={(e) => handleHoursChange(index, 'open', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <TextField
                        fullWidth
                        type="time"
                        value={schedule.close}
                        disabled={!editMode || schedule.closed}
                        size="small"
                        onChange={(e) => handleHoursChange(index, 'close', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={!schedule.closed}
                            disabled={!editMode}
                            onChange={(e) => handleHoursChange(index, 'closed', !e.target.checked)}
                          />
                        }
                        label="Open"
                      />
                    </Grid>
                  </Grid>
                  {index < operatingHours.length - 1 && <Divider sx={{ mt: 2 }} />}
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Settings Sidebar */}
        <Grid item xs={12} lg={4}>
          {/* Notification Settings */}
          <Card sx={{ mb: 3 }}>
            <CardHeader
              title="Notifications"
              avatar={
                <Avatar sx={{ bgcolor: '#9c27b0' }}>
                  <NotificationsIcon />
                </Avatar>
              }
            />
            <CardContent>
              <List dense>
                <ListItem>
                  <ListItemText primary="Order Notifications" secondary="Get notified of new orders" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.orderNotifications}
                      onChange={() => handleNotificationChange('orderNotifications')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Promotion Alerts" secondary="Marketing campaign updates" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.promotionAlerts}
                      onChange={() => handleNotificationChange('promotionAlerts')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Customer Feedback" secondary="New reviews and ratings" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.customerFeedback}
                      onChange={() => handleNotificationChange('customerFeedback')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Weekly Reports" secondary="Performance summaries" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.weeklyReports}
                      onChange={() => handleNotificationChange('weeklyReports')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemText primary="Low Stock Alerts" secondary="Inventory warnings" />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.lowStockAlerts}
                      onChange={() => handleNotificationChange('lowStockAlerts')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card sx={{ mb: 3 }}>
            <CardHeader
              title="Payment Methods"
              avatar={
                <Avatar sx={{ bgcolor: '#f44336' }}>
                  <PaymentIcon />
                </Avatar>
              }
              action={
                <Button size="small" onClick={() => handleOpenDialog('payment')}>
                  Configure
                </Button>
              }
            />
            <CardContent>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <PaymentIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="PayFast"
                    secondary={paymentSettings.payfast.merchantId}
                  />
                  <ListItemSecondaryAction>
                    <Chip
                      label={paymentSettings.payfast.enabled ? 'Active' : 'Inactive'}
                      color={paymentSettings.payfast.enabled ? 'success' : 'default'}
                      size="small"
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <PaymentIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Peach Payments"
                    secondary={paymentSettings.peach.entityId}
                  />
                  <ListItemSecondaryAction>
                    <Chip
                      label={paymentSettings.peach.enabled ? 'Active' : 'Inactive'}
                      color={paymentSettings.peach.enabled ? 'success' : 'default'}
                      size="small"
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <ReceiptIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Cash on Delivery"
                    secondary="Accept cash payments"
                  />
                  <ListItemSecondaryAction>
                    <Chip
                      label={paymentSettings.cash.enabled ? 'Active' : 'Inactive'}
                      color={paymentSettings.cash.enabled ? 'success' : 'default'}
                      size="small"
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader title="Quick Actions" />
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<SecurityIcon />}
                    onClick={() => handleOpenDialog('security')}
                  >
                    Security Settings
                  </Button>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<LanguageIcon />}
                    onClick={() => handleOpenDialog('language')}
                  >
                    Language Preferences
                  </Button>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<ReceiptIcon />}
                    onClick={() => handleOpenDialog('tax')}
                  >
                    Tax Settings
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Settings Dialogs */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogType === 'payment' && 'Payment Configuration'}
          {dialogType === 'security' && 'Security Settings'}
          {dialogType === 'language' && 'Language Preferences'}
          {dialogType === 'tax' && 'Tax Settings'}
        </DialogTitle>
        <DialogContent>
          {dialogType === 'payment' && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                Configure your payment provider settings. Contact support for API key setup.
              </Typography>
              <TextField
                fullWidth
                label="PayFast Merchant ID"
                value={paymentSettings.payfast.merchantId}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Peach Payments Entity ID"
                value={paymentSettings.peach.entityId}
                sx={{ mb: 2 }}
              />
            </Box>
          )}
          {dialogType === 'security' && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                Manage your account security settings and two-factor authentication.
              </Typography>
              <TextField
                fullWidth
                label="Current Password"
                type="password"
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="New Password"
                type="password"
                sx={{ mb: 2 }}
              />
              <FormControlLabel
                control={<Switch />}
                label="Enable Two-Factor Authentication"
              />
            </Box>
          )}
          {dialogType === 'language' && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                Select your preferred language for the restaurant manager interface.
              </Typography>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Interface Language</InputLabel>
                <Select defaultValue="en" label="Interface Language">
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="af">Afrikaans</MenuItem>
                  <MenuItem value="zu">Zulu</MenuItem>
                  <MenuItem value="xh">Xhosa</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Customer Communication</InputLabel>
                <Select defaultValue="en" label="Customer Communication">
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="af">Afrikaans</MenuItem>
                  <MenuItem value="zu">Zulu</MenuItem>
                  <MenuItem value="xh">Xhosa</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
          {dialogType === 'tax' && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                Configure tax settings for SARS compliance and reporting.
              </Typography>
              <TextField
                fullWidth
                label="VAT Registration Number"
                placeholder="4123456789"
                sx={{ mb: 2 }}
              />
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>VAT Rate</InputLabel>
                <Select defaultValue="15" label="VAT Rate">
                  <MenuItem value="0">0% (Exempt)</MenuItem>
                  <MenuItem value="15">15% (Standard Rate)</MenuItem>
                </Select>
              </FormControl>
              <FormControlLabel
                control={<Switch defaultChecked />}
                label="Include VAT in displayed prices"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Save Settings
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SettingsPage;