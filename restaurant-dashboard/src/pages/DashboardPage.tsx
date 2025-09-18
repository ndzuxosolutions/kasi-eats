import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  useTheme,
} from '@mui/material';
import {
  TrendingUp,
  Receipt,
  AttachMoney,
  Schedule,
  Star,
  LocalShipping,
} from '@mui/icons-material';

// Mock data - will be replaced with real API calls
const mockStats = {
  todayOrders: 24,
  todayRevenue: 2450, // in ZAR
  averageOrderValue: 102, // in ZAR
  averageRating: 4.6,
  activeOrders: 5,
  completedToday: 19,
};

const mockRecentOrders = [
  {
    id: '1',
    orderNumber: 'KE-001234',
    customerName: 'Thabo Mthembu',
    items: 2,
    total: 145.50,
    status: 'preparing' as const,
    placedAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
  },
  {
    id: '2',
    orderNumber: 'KE-001235',
    customerName: 'Sarah Johnson',
    items: 1,
    total: 89.00,
    status: 'ready' as const,
    placedAt: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
  },
  {
    id: '3',
    orderNumber: 'KE-001236',
    customerName: 'Mpho Letsatsi',
    items: 3,
    total: 198.75,
    status: 'accepted' as const,
    placedAt: new Date(Date.now() - 3 * 60 * 1000), // 3 minutes ago
  },
];

const StatCard: React.FC<{
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
}> = ({ title, value, subtitle, icon, color = 'primary' }) => {
  const theme = useTheme();
  
  return (
    <Card>
      <CardContent>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="textSecondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              backgroundColor: theme.palette[color as keyof typeof theme.palette].main + '15',
              borderRadius: 2,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {React.cloneElement(icon as React.ReactElement, {
              sx: { 
                fontSize: 32, 
                color: theme.palette[color as keyof typeof theme.palette].main 
              },
            })}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'accepted':
      return 'info';
    case 'preparing':
      return 'primary';
    case 'ready':
      return 'success';
    case 'picked_up':
      return 'secondary';
    default:
      return 'default';
  }
};

const formatTimeAgo = (date: Date) => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};

const DashboardPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Good morning! 👋
      </Typography>
      
      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Today's Orders"
            value={mockStats.todayOrders}
            subtitle={`${mockStats.activeOrders} active`}
            icon={<Receipt />}
            color="primary"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Today's Revenue"
            value={`R${mockStats.todayRevenue.toFixed(2)}`}
            subtitle="South African Rand"
            icon={<AttachMoney />}
            color="success"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Average Order"
            value={`R${mockStats.averageOrderValue.toFixed(2)}`}
            subtitle="Per order value"
            icon={<TrendingUp />}
            color="info"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Rating"
            value={mockStats.averageRating.toFixed(1)}
            subtitle="Average customer rating"
            icon={<Star />}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Recent Orders */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Recent Orders
              </Typography>
              
              <Stack spacing={2}>
                {mockRecentOrders.map((order) => (
                  <Box
                    key={order.id}
                    sx={{
                      p: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 1,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {order.orderNumber}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {order.customerName} • {order.items} item{order.items > 1 ? 's' : ''}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {formatTimeAgo(order.placedAt)}
                        </Typography>
                      </Box>
                      
                      <Stack alignItems="flex-end" spacing={1}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          R{order.total.toFixed(2)}
                        </Typography>
                        <Chip
                          label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          color={getStatusColor(order.status) as any}
                          size="small"
                        />
                      </Stack>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Quick Actions
              </Typography>
              
              <Stack spacing={2}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid',
                    borderColor: 'primary.main',
                    borderRadius: 1,
                    backgroundColor: 'primary.main' + '05',
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'primary.main' + '10',
                    },
                  }}
                >
                  <Schedule sx={{ fontSize: 32, color: 'primary.main', mb: 1 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Update Operating Hours
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Manage when you're open
                  </Typography>
                </Box>
                
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid',
                    borderColor: 'secondary.main',
                    borderRadius: 1,
                    backgroundColor: 'secondary.main' + '05',
                    textAlign: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'secondary.main' + '10',
                    },
                  }}
                >
                  <LocalShipping sx={{ fontSize: 32, color: 'secondary.main', mb: 1 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Delivery Settings
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Update radius & fees
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;