import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Restaurant as RestaurantIcon,
  Category as CategoryIcon,
  AttachMoney as MoneyIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon
} from '@mui/icons-material';

const StatCard = ({ title, value, icon, color = 'primary' }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: `${color}.main` }}>
          {icon}
        </Avatar>
        <Box>
          <Typography variant="h4" component="div" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const PerformanceList = ({ title, items, icon, emptyMessage }) => (
  <Paper sx={{ p: 2, height: '100%' }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
      {icon}
      <Typography variant="h6">
        {title}
      </Typography>
    </Box>

    {items && items.length > 0 ? (
      <List dense>
        {items.map((item, index) => (
          <React.Fragment key={item.itemId || index}>
            <ListItem>
              <ListItemAvatar>
                <Avatar sx={{ width: 32, height: 32, fontSize: '0.875rem' }}>
                  {index + 1}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={item.name}
                secondary={
                  <Box>
                    <Typography variant="caption" display="block">
                      {item.orders} orders • R{item.revenue?.toFixed(2)} revenue
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.margin?.toFixed(1)}% margin
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
            {index < items.length - 1 && <Divider variant="inset" component="li" />}
          </React.Fragment>
        ))}
      </List>
    ) : (
      <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
        {emptyMessage}
      </Typography>
    )}
  </Paper>
);

const MenuStats = ({ menuStats, performance, loading = false }) => {
  if (loading) {
    return (
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography>Loading statistics...</Typography>
      </Paper>
    );
  }

  const formatCurrency = (value) => {
    return `R${value?.toFixed(2) || '0.00'}`;
  };

  const formatRating = (value) => {
    return value?.toFixed(1) || '0.0';
  };

  return (
    <Box sx={{ mb: 3 }}>
      {/* Main Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Items"
            value={menuStats?.totalItems || 0}
            icon={<RestaurantIcon />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Categories"
            value={menuStats?.totalCategories || 0}
            icon={<CategoryIcon />}
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Avg. Price"
            value={formatCurrency(menuStats?.averagePrice)}
            icon={<MoneyIcon />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Avg. Rating"
            value={formatRating(menuStats?.averageRating)}
            icon={<StarIcon />}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Performance Analytics */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <PerformanceList
            title="Top Performers"
            items={performance?.topPerformers}
            icon={<TrendingUpIcon color="success" />}
            emptyMessage="No top performers data available"
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <PerformanceList
            title="Low Performers"
            items={performance?.lowPerformers}
            icon={<TrendingDownIcon color="warning" />}
            emptyMessage="No low performers data available"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default MenuStats;