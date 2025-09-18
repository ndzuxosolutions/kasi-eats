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
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar
} from '@mui/material';
import {
  TrendingUp,
  Timeline,
  PieChart as PieChartIcon,
  TableChart,
  Download,
  DateRange
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { mockAnalyticsData } from '../utils/mockData';

const AnalyticsPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [timePeriod, setTimePeriod] = useState('last_30_days');

  const { overview, revenueChart, ordersByHour, topDeliveryAreas } = mockAnalyticsData;

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Chart colors
  const chartColors = ['#06c167', '#ff6900', '#1976d2', '#9c27b0', '#f44336'];

  // Process data for different chart types
  const hourlyData = ordersByHour.map(item => ({
    ...item,
    revenue: item.orders * 95.5 // Approximate revenue per order
  }));

  const deliveryAreaData = topDeliveryAreas.map((area, index) => ({
    ...area,
    fill: chartColors[index % chartColors.length]
  }));

  const weeklyComparison = [
    { week: 'Week 1', currentPeriod: 28450, previousPeriod: 25200 },
    { week: 'Week 2', currentPeriod: 31250, previousPeriod: 28900 },
    { week: 'Week 3', currentPeriod: 29800, previousPeriod: 30100 },
    { week: 'Week 4', currentPeriod: 35930, previousPeriod: 32450 }
  ];

  // Tab panels content
  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Analytics & Insights
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Deep dive into your restaurant's performance with comprehensive analytics
        </Typography>
      </Box>

      {/* Controls */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Time Period</InputLabel>
              <Select
                value={timePeriod}
                label="Time Period"
                onChange={(e) => setTimePeriod(e.target.value)}
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="yesterday">Yesterday</MenuItem>
                <MenuItem value="last_7_days">Last 7 Days</MenuItem>
                <MenuItem value="last_30_days">Last 30 Days</MenuItem>
                <MenuItem value="last_3_months">Last 3 Months</MenuItem>
                <MenuItem value="last_year">Last Year</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="outlined"
              startIcon={<DateRange />}
              fullWidth
            >
              Custom Date Range
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="outlined"
              startIcon={<Download />}
              fullWidth
            >
              Export Data
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Chip
              label={`Showing: ${timePeriod.replace('_', ' ')}`}
              color="primary"
              variant="outlined"
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Key Metrics Summary */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#06c167', mr: 2 }}>
                  <TrendingUp />
                </Avatar>
                <Typography variant="h6">Revenue Growth</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#06c167' }}>
                +12.5%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                vs previous period
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#ff6900', mr: 2 }}>
                  <Timeline />
                </Avatar>
                <Typography variant="h6">Order Volume</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#ff6900' }}>
                1,247
              </Typography>
              <Typography variant="body2" color="text.secondary">
                total orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#1976d2', mr: 2 }}>
                  <PieChartIcon />
                </Avatar>
                <Typography variant="h6">Avg Order Value</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1976d2' }}>
                R100.58
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +4.2% vs last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: '#9c27b0', mr: 2 }}>
                  <TableChart />
                </Avatar>
                <Typography variant="h6">Customer Retention</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#9c27b0' }}>
                68.5%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                returning customers
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Analytics Tabs */}
      <Paper sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Revenue Analysis" />
            <Tab label="Order Patterns" />
            <Tab label="Delivery Areas" />
            <Tab label="Performance Comparison" />
          </Tabs>
        </Box>

        {/* Revenue Analysis Tab */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12} lg={8}>
              <Typography variant="h6" gutterBottom>
                Revenue Trend Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueChart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [`R${value.toLocaleString()}`, 'Revenue']}
                    labelFormatter={(value) => new Date(value).toLocaleDateString('en-ZA')}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#06c167"
                    fill="#06c167"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Grid>
            <Grid item xs={12} lg={4}>
              <Typography variant="h6" gutterBottom>
                Weekly Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip formatter={(value) => `R${value.toLocaleString()}`} />
                  <Bar dataKey="currentPeriod" fill="#06c167" name="Current Period" />
                  <Bar dataKey="previousPeriod" fill="#e0e0e0" name="Previous Period" />
                </BarChart>
              </ResponsiveContainer>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Order Patterns Tab */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12} lg={8}>
              <Typography variant="h6" gutterBottom>
                Orders by Hour of Day
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="#ff6900"
                    strokeWidth={2}
                    dot={{ fill: '#ff6900' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Grid>
            <Grid item xs={12} lg={4}>
              <Typography variant="h6" gutterBottom>
                Peak Hours Summary
              </Typography>
              <Box sx={{ space: 2 }}>
                <Paper sx={{ p: 2, mb: 2, bgcolor: '#fff3e0' }}>
                  <Typography variant="body2" color="text.secondary">
                    Busiest Hour
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#ff6900' }}>
                    7:00 PM (112 orders)
                  </Typography>
                </Paper>
                <Paper sx={{ p: 2, mb: 2, bgcolor: '#e8f5e8' }}>
                  <Typography variant="body2" color="text.secondary">
                    Lunch Rush
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#06c167' }}>
                    12:00 PM (89 orders)
                  </Typography>
                </Paper>
                <Paper sx={{ p: 2, bgcolor: '#e3f2fd' }}>
                  <Typography variant="body2" color="text.secondary">
                    Quietest Hour
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#1976d2' }}>
                    6:00 AM (12 orders)
                  </Typography>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Delivery Areas Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Orders by Delivery Area
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={deliveryAreaData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="orders"
                  >
                    {deliveryAreaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} orders`} />
                </PieChart>
              </ResponsiveContainer>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Area Performance Details
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Area</TableCell>
                      <TableCell align="right">Orders</TableCell>
                      <TableCell align="right">Revenue</TableCell>
                      <TableCell align="right">Success Rate</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topDeliveryAreas.map((area) => (
                      <TableRow key={area.area}>
                        <TableCell component="th" scope="row">
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {area.area}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {area.what3words}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">{area.orders}</TableCell>
                        <TableCell align="right">R{area.revenue.toLocaleString()}</TableCell>
                        <TableCell align="right">
                          <Chip
                            label={`${area.successRate}%`}
                            color={area.successRate > 95 ? 'success' : 'warning'}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Performance Comparison Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Performance Comparison
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ color: '#06c167', fontWeight: 600 }}>
                    #2
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    in your area
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Revenue ranking among similar restaurants
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ color: '#ff6900', fontWeight: 600 }}>
                    94.2%
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    delivery success
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Above area average of 91.5%
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ color: '#1976d2', fontWeight: 600 }}>
                    4.6
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    average rating
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Above platform average of 4.2
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default AnalyticsPage;