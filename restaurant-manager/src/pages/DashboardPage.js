import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  IconButton,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Button,
  LinearProgress,
  Divider,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  People,
  AttachMoney,
  LocalShipping,
  MoreVert,
  Star,
  LocationOn,
  Notifications
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { apiService } from '../services/api';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // For now, we'll use a hardcoded restaurant ID
  // In a real app, this would come from authentication/context
  const restaurantId = 'rest_test123';

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiService.getRestaurantDashboard(restaurantId);
        setDashboardData(data);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [restaurantId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!dashboardData) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="warning">No dashboard data available</Alert>
      </Box>
    );
  }

  // Extract data from API response
  const { restaurant, metrics, revenueTrend, deliveryAreas, topItems, recentFeedback, alerts } = dashboardData;

  // Metric cards data from API
  const metricCards = [
    {
      title: 'Total Revenue',
      value: metrics.totalRevenue.formatted,
      change: metrics.totalRevenue.growth > 0 ? `+${metrics.totalRevenue.growth}%` : `${metrics.totalRevenue.growth}%`,
      trending: metrics.totalRevenue.growth > 0 ? 'up' : 'down',
      period: 'vs last month',
      icon: <AttachMoney sx={{ fontSize: 24 }} />,
      color: '#06c167'
    },
    {
      title: 'Total Orders',
      value: metrics.totalOrders.value.toLocaleString(),
      change: metrics.totalOrders.growth > 0 ? `+${metrics.totalOrders.growth}%` : `${metrics.totalOrders.growth}%`,
      trending: metrics.totalOrders.growth > 0 ? 'up' : 'down',
      period: 'vs last month',
      icon: <ShoppingCart sx={{ fontSize: 24 }} />,
      color: '#ff6900'
    },
    {
      title: 'Avg Order Value',
      value: metrics.avgOrderValue.formatted,
      change: metrics.avgOrderValue.growth > 0 ? `+${metrics.avgOrderValue.growth}%` : `${metrics.avgOrderValue.growth}%`,
      trending: metrics.avgOrderValue.growth > 0 ? 'up' : 'down',
      period: 'vs last month',
      icon: <TrendingUp sx={{ fontSize: 24 }} />,
      color: '#1976d2'
    },
    {
      title: 'Delivery Success',
      value: metrics.deliverySuccessRate.formatted,
      change: metrics.deliverySuccessRate.growth > 0 ? `+${metrics.deliverySuccessRate.growth}%` : `${metrics.deliverySuccessRate.growth}%`,
      trending: metrics.deliverySuccessRate.growth > 0 ? 'up' : 'down',
      period: 'vs last month',
      icon: <LocalShipping sx={{ fontSize: 24 }} />,
      color: '#9c27b0'
    }
  ];

  // Chart colors
  const chartColors = ['#06c167', '#ff6900', '#1976d2', '#9c27b0', '#f44336'];

  // Format recent revenue data for chart
  const recentRevenueData = revenueTrend.slice(-7);

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back to {restaurant.name}! Here's what's happening with your restaurant today.
        </Typography>
      </Box>

      {/* Quick Actions Banner */}
      <Paper sx={{ p: 3, mb: 4, bgcolor: '#06c167', color: 'white' }}>
        <Grid container alignItems="center" spacing={3}>
          <Grid item xs={12} md={8}>
            <Typography variant="h6" gutterBottom>
              🎉 Heritage Day promotion is performing well!
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Your Heritage Day Special campaign has generated R18,950 in revenue with 234 orders.
              Consider extending it for the weekend.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            <Button
              variant="contained"
              sx={{
                bgcolor: 'white',
                color: '#06c167',
                '&:hover': { bgcolor: '#f5f5f5' }
              }}
            >
              View Campaign
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {/* Metric Cards */}
        {metricCards.map((metric, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Avatar sx={{ bgcolor: metric.color, width: 48, height: 48 }}>
                    {metric.icon}
                  </Avatar>
                  <IconButton size="small">
                    <MoreVert />
                  </IconButton>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {metric.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Chip
                    icon={metric.trending === 'up' ? <TrendingUp sx={{ fontSize: 16 }} /> : <TrendingDown sx={{ fontSize: 16 }} />}
                    label={metric.change}
                    size="small"
                    color={metric.trending === 'up' ? 'success' : 'error'}
                    variant="outlined"
                  />
                  <Typography variant="caption" color="text.secondary">
                    {metric.period}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {/* Revenue Trend Chart */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Revenue Trend (Last 7 Days)
              </Typography>
              <Button size="small" variant="outlined">
                View Details
              </Button>
            </Box>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={recentRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                  stroke="#6c6c70"
                />
                <YAxis stroke="#6c6c70" />
                <Tooltip
                  formatter={(value, name) => [`R${value.toLocaleString()}`, name === 'revenue' ? 'Revenue' : 'Orders']}
                  labelFormatter={(value) => new Date(value).toLocaleDateString('en-ZA', { weekday: 'long', month: 'short', day: 'numeric' })}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#06c167"
                  strokeWidth={3}
                  dot={{ fill: '#06c167', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Top Delivery Areas */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Top Delivery Areas
            </Typography>
            <List sx={{ width: '100%' }}>
              {deliveryAreas.slice(0, 5).map((area, index) => (
                <React.Fragment key={area.name}>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: chartColors[index], width: 32, height: 32 }}>
                        <LocationOn sx={{ fontSize: 16 }} />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {area.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {area.orders} orders
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            {area.what3words} • {area.successRate}% success
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={area.successRate}
                            sx={{
                              mt: 0.5,
                              height: 4,
                              borderRadius: 2,
                              bgcolor: '#f0f0f0',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: chartColors[index]
                              }
                            }}
                          />
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < deliveryAreas.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Menu Performance */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Top Performing Items
            </Typography>
            <List>
              {topItems.map((item, index) => (
                <ListItem key={item.name} sx={{ px: 0 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: '#06c167', width: 32, height: 32 }}>
                      {index + 1}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.name}
                    secondary={
                      <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                        <Typography variant="caption">
                          {item.orders} orders
                        </Typography>
                        <Typography variant="caption">
                          R{item.revenue.toLocaleString()}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#06c167' }}>
                          {item.margin}% margin
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Recent Customer Feedback */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recent Feedback
              </Typography>
              <Button size="small" variant="outlined">
                View All
              </Button>
            </Box>
            <List>
              {recentFeedback.slice(0, 3).map((review) => (
                <ListItem key={review.id} sx={{ px: 0, alignItems: 'flex-start' }}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: '#ff6900', width: 32, height: 32 }}>
                      {review.customerName.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {review.customerName}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} sx={{ fontSize: 14, color: '#ffa726' }} />
                          ))}
                        </Box>
                      </Box>
                    }
                    secondary={
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                        {review.comment}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Quick Actions
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Notifications />}
                  sx={{ py: 1.5, justifyContent: 'flex-start' }}
                >
                  Create Promotion
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<ShoppingCart />}
                  sx={{ py: 1.5, justifyContent: 'flex-start' }}
                >
                  Update Menu
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<People />}
                  sx={{ py: 1.5, justifyContent: 'flex-start' }}
                >
                  View Customers
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<TrendingUp />}
                  sx={{ py: 1.5, justifyContent: 'flex-start' }}
                >
                  View Analytics
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;