import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Button,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Rating,
  LinearProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  People as PeopleIcon,
  TrendingUp,
  LocationOn,
  Star,
  Message,
  Email,
  Phone,
  Close
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { mockCustomerData } from '../utils/mockData';

const CustomersPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const { overview, segments, demographics, feedback } = mockCustomerData;

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCustomer(null);
  };

  // Chart colors
  const chartColors = ['#06c167', '#ff6900', '#1976d2', '#9c27b0', '#f44336'];

  // Mock detailed customer data
  const mockCustomers = [
    {
      id: 'CUST-001',
      name: 'Thabo Mthembu',
      email: 'thabo.m@email.com',
      phone: '+27 82 123 4567',
      segment: 'loyal_customers',
      lifetimeValue: 1250.75,
      totalOrders: 23,
      avgOrderValue: 95.50,
      lastOrder: '2025-09-14',
      location: 'Soweto',
      what3words: 'plans.backer.toned',
      joinDate: '2024-11-15',
      rating: 4.8
    },
    {
      id: 'CUST-002',
      name: 'Nomsa Khumalo',
      email: 'nomsa.k@email.com',
      phone: '+27 83 456 7890',
      segment: 'high_value',
      lifetimeValue: 2150.25,
      totalOrders: 15,
      avgOrderValue: 185.75,
      lastOrder: '2025-09-13',
      location: 'Sandton',
      what3words: 'logic.dates.boat',
      joinDate: '2024-08-22',
      rating: 4.9
    },
    {
      id: 'CUST-003',
      name: 'Sipho Dlamini',
      email: 'sipho.d@email.com',
      phone: '+27 84 789 0123',
      segment: 'new_customers',
      lifetimeValue: 195.50,
      totalOrders: 3,
      avgOrderValue: 65.17,
      lastOrder: '2025-09-12',
      location: 'Alexandra',
      what3words: 'fresh.music.tiger',
      joinDate: '2025-08-28',
      rating: 4.5
    }
  ];

  const getSegmentColor = (segment) => {
    switch (segment) {
      case 'loyal_customers': return 'success';
      case 'high_value': return 'primary';
      case 'new_customers': return 'info';
      case 'township_customers': return 'secondary';
      case 'at_risk': return 'error';
      default: return 'default';
    }
  };

  const getSegmentLabel = (segment) => {
    return segments.find(s => s.id === segment)?.name || segment;
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  // Customer Detail Dialog
  const CustomerDetailDialog = () => (
    <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Customer Details</Typography>
          <IconButton onClick={handleCloseDialog}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        {selectedCustomer && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Avatar
                  sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: '#06c167', fontSize: '2rem' }}
                >
                  {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Typography variant="h6" gutterBottom>
                  {selectedCustomer.name}
                </Typography>
                <Chip
                  label={getSegmentLabel(selectedCustomer.segment)}
                  color={getSegmentColor(selectedCustomer.segment)}
                  sx={{ mb: 2 }}
                />
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                  <Star sx={{ color: '#ffa726', mr: 0.5 }} />
                  <Typography>{selectedCustomer.rating} Rating</Typography>
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={8}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Email</Typography>
                  <Typography variant="body1" gutterBottom>{selectedCustomer.email}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Phone</Typography>
                  <Typography variant="body1" gutterBottom>{selectedCustomer.phone}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Location</Typography>
                  <Typography variant="body1" gutterBottom>{selectedCustomer.location}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">what3words</Typography>
                  <Typography variant="body1" gutterBottom>{selectedCustomer.what3words}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Member Since</Typography>
                  <Typography variant="body1" gutterBottom>
                    {new Date(selectedCustomer.joinDate).toLocaleDateString('en-ZA')}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="body2" color="text.secondary">Last Order</Typography>
                  <Typography variant="body1" gutterBottom>
                    {new Date(selectedCustomer.lastOrder).toLocaleDateString('en-ZA')}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" color="primary">
                      R{selectedCustomer.lifetimeValue.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Lifetime Value
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" color="secondary">
                      {selectedCustomer.totalOrders}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Orders
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ color: '#1976d2' }}>
                      R{selectedCustomer.avgOrderValue.toFixed(2)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Avg Order Value
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        )}
      </DialogContent>
      <DialogActions>
        <Button startIcon={<Email />}>Send Email</Button>
        <Button startIcon={<Message />}>Send Offer</Button>
        <Button variant="contained" onClick={handleCloseDialog}>Close</Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Customer Insights
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Understand your customers and drive engagement with data-driven insights
        </Typography>
      </Box>

      {/* Overview Metrics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#06c167' }}>
                    {overview.totalCustomers.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Customers
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#06c167' }}>
                  <PeopleIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#ff6900' }}>
                    {overview.newCustomersThisMonth}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    New This Month
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#ff6900' }}>
                  <TrendingUp />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                    R{overview.averageLifetimeValue.toFixed(2)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Lifetime Value
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#1976d2' }}>
                  <TrendingUp />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#9c27b0' }}>
                    {overview.satisfactionScore}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Satisfaction Score
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#9c27b0' }}>
                  <Star />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Customer Analytics Tabs */}
      <Paper sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Customer Database" />
            <Tab label="Segments" />
            <Tab label="Demographics" />
            <Tab label="Feedback" />
          </Tabs>
        </Box>

        {/* Customer Database Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ p: 3 }}>
            {/* Search and Filters */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Segment</InputLabel>
                  <Select
                    value={segmentFilter}
                    label="Segment"
                    onChange={(e) => setSegmentFilter(e.target.value)}
                  >
                    <MenuItem value="all">All Segments</MenuItem>
                    {segments.map(segment => (
                      <MenuItem key={segment.id} value={segment.id}>
                        {segment.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<FilterIcon />}
                  sx={{ height: '56px' }}
                >
                  Export
                </Button>
              </Grid>
            </Grid>

            {/* Customer Table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Customer</TableCell>
                    <TableCell>Segment</TableCell>
                    <TableCell align="right">Lifetime Value</TableCell>
                    <TableCell align="right">Orders</TableCell>
                    <TableCell align="right">Avg Order</TableCell>
                    <TableCell align="right">Last Order</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockCustomers.map((customer) => (
                    <TableRow key={customer.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ mr: 2, bgcolor: chartColors[0] }}>
                            {customer.name.split(' ').map(n => n[0]).join('')}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {customer.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              <LocationOn sx={{ fontSize: 12, mr: 0.5 }} />
                              {customer.location}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={getSegmentLabel(customer.segment)}
                          color={getSegmentColor(customer.segment)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="right">
                        R{customer.lifetimeValue.toLocaleString()}
                      </TableCell>
                      <TableCell align="right">{customer.totalOrders}</TableCell>
                      <TableCell align="right">R{customer.avgOrderValue.toFixed(2)}</TableCell>
                      <TableCell align="right">
                        {new Date(customer.lastOrder).toLocaleDateString('en-ZA')}
                      </TableCell>
                      <TableCell align="center">
                        <Button
                          size="small"
                          onClick={() => handleViewCustomer(customer)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>

        {/* Segments Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {segments.map((segment, index) => (
                <Grid item xs={12} md={6} lg={4} key={segment.id}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {segment.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {segment.description}
                      </Typography>
                      <Box sx={{ my: 2 }}>
                        <Typography variant="h4" sx={{ fontWeight: 600, color: chartColors[index % chartColors.length] }}>
                          {segment.count.toLocaleString()}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          customers ({segment.percentage}%)
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={segment.percentage}
                        sx={{
                          mb: 2,
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#f0f0f0',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: chartColors[index % chartColors.length]
                          }
                        }}
                      />
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">
                            Avg Order Value
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            R{segment.avgOrderValue.toFixed(2)}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">
                            Lifetime Value
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            R{segment.lifetimeValue.toFixed(2)}
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </TabPanel>

        {/* Demographics Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Age Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={demographics.ageGroups}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {demographics.ageGroups.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} customers`} />
                </PieChart>
              </ResponsiveContainer>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Location Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={demographics.locations}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#06c167" />
                </BarChart>
              </ResponsiveContainer>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Payment Preferences
              </Typography>
              <List>
                {demographics.paymentPreferences.map((payment, index) => (
                  <ListItem key={payment.method} sx={{ px: 0 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {payment.method.toUpperCase()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {payment.percentage}%
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <LinearProgress
                          variant="determinate"
                          value={payment.percentage}
                          sx={{
                            mt: 0.5,
                            height: 6,
                            borderRadius: 3,
                            bgcolor: '#f0f0f0',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: chartColors[index % chartColors.length]
                            }
                          }}
                        />
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Feedback Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {feedback.map((review) => (
                <Grid item xs={12} md={6} key={review.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ mr: 2, bgcolor: '#ff6900' }}>
                          {review.customerName.charAt(0)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {review.customerName}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Rating value={review.rating} size="small" readOnly />
                            <Typography variant="caption" color="text.secondary">
                              {new Date(review.date).toLocaleDateString('en-ZA')}
                            </Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          R{review.orderValue.toFixed(2)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        {review.comment}
                      </Typography>
                      {review.response ? (
                        <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                            Your Response:
                          </Typography>
                          <Typography variant="body2">
                            {review.response}
                          </Typography>
                        </Paper>
                      ) : (
                        <Button size="small" variant="outlined">
                          Respond
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </TabPanel>
      </Paper>

      {/* Customer Detail Dialog */}
      <CustomerDetailDialog />
    </Box>
  );
};

export default CustomersPage;