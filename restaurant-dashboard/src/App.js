import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Container,
  Grid,
  Chip,
  Button,
  Badge,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider
} from '@mui/material';
import {
  Notifications,
  CheckCircle,
  Schedule,
  LocalShipping,
  Restaurant,
  TrendingUp,
  AttachMoney
} from '@mui/icons-material';

// Mock real-time orders data
const mockOrders = [
  {
    id: 'KE-001234',
    customerName: 'Thabo Mthembu',
    items: ['Boerewors Roll', 'Chips'],
    total: 145.50,
    status: 'new',
    time: '2 min ago',
    address: 'plans.backer.toned',
    phone: '+27 82 123 4567'
  },
  {
    id: 'KE-001235',
    customerName: 'Sarah Johnson',
    items: ['Bunny Chow'],
    total: 89.00,
    status: 'preparing',
    time: '8 min ago',
    address: 'winds.jumps.laptop',
    phone: '+27 71 987 6543'
  },
  {
    id: 'KE-001236',
    customerName: 'Mpho Letsatsi',
    items: ['Braai Pack', 'Pap & Wors', 'Chakalaka'],
    total: 198.75,
    status: 'ready',
    time: '12 min ago',
    address: 'proud.lions.circle',
    phone: '+27 83 456 7890'
  }
];

const OrderCard = ({ order, onStatusUpdate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'error';
      case 'preparing': return 'warning';
      case 'ready': return 'success';
      case 'collected': return 'info';
      default: return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'new': return 'NEW ORDER';
      case 'preparing': return 'PREPARING';
      case 'ready': return 'READY';
      case 'collected': return 'COLLECTED';
      default: return status.toUpperCase();
    }
  };

  const getNextAction = (status) => {
    switch (status) {
      case 'new': return { text: 'Accept Order', nextStatus: 'preparing', color: 'primary' };
      case 'preparing': return { text: 'Mark Ready', nextStatus: 'ready', color: 'success' };
      case 'ready': return { text: 'Mark Collected', nextStatus: 'collected', color: 'info' };
      default: return null;
    }
  };

  const nextAction = getNextAction(order.status);

  return (
    <Card sx={{ mb: 2, border: order.status === 'new' ? '2px solid #f44336' : '1px solid #e0e0e0' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {order.id}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {order.customerName} • {order.time}
            </Typography>
          </Box>
          <Chip
            label={getStatusText(order.status)}
            color={getStatusColor(order.status)}
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <Typography variant="body1" sx={{ mb: 1 }}>
          <strong>Items:</strong> {order.items.join(', ')}
        </Typography>

        <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
          📍 <strong>what3words:</strong> {order.address}
        </Typography>

        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
          📞 {order.phone}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
            R{order.total.toFixed(2)}
          </Typography>

          {nextAction && (
            <Button
              variant="contained"
              color={nextAction.color}
              size="small"
              onClick={() => onStatusUpdate(order.id, nextAction.nextStatus)}
              sx={{ minWidth: 120 }}
            >
              {nextAction.text}
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

const StatCard = ({ title, value, subtitle, icon, color = 'primary', trend }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 600, mb: 1 }}>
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
              backgroundColor: `${color}.main`,
              borderRadius: 2,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}
          >
            {icon}
          </Box>
        </Box>

        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <TrendingUp sx={{ fontSize: 16, color: 'success.main', mr: 0.5 }} />
            <Typography variant="body2" color="success.main">
              {trend}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

function App() {
  const [orders, setOrders] = useState(mockOrders);
  const [newOrderAlert, setNewOrderAlert] = useState(false);

  // Simulate new orders coming in
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate a new order every 30 seconds
      if (Math.random() > 0.7) {
        setNewOrderAlert(true);
        setTimeout(() => setNewOrderAlert(false), 5000);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const newOrdersCount = orders.filter(order => order.status === 'new').length;
  const preparingCount = orders.filter(order => order.status === 'preparing').length;
  const readyCount = orders.filter(order => order.status === 'ready').length;

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', p: 3 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, color: '#E67E22', mb: 1 }}>
              🍕 Kasi Eats
            </Typography>
            <Typography variant="h5" color="textSecondary">
              Restaurant Dashboard
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Badge badgeContent={newOrdersCount} color="error">
              <Notifications sx={{ fontSize: 32, color: 'text.secondary' }} />
            </Badge>
            <Typography variant="body2" color="textSecondary">
              Welcome back! 👋
            </Typography>
          </Box>
        </Box>

        {/* New Order Alert */}
        {newOrderAlert && (
          <Alert
            severity="info"
            sx={{ mb: 3 }}
            onClose={() => setNewOrderAlert(false)}
          >
            🔔 New order received! Check your orders below.
          </Alert>
        )}

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Today's Orders"
              value="24"
              subtitle={`${newOrdersCount + preparingCount + readyCount} active`}
              icon={<Restaurant />}
              color="primary"
              trend="+12% from yesterday"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Today's Revenue"
              value="R2,450"
              subtitle="South African Rand"
              icon={<AttachMoney />}
              color="success"
              trend="+8% from yesterday"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Average Order"
              value="R102"
              subtitle="Per order value"
              icon={<TrendingUp />}
              color="info"
              trend="+5% from yesterday"
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Active Orders"
              value={newOrdersCount + preparingCount + readyCount}
              subtitle={`${readyCount} ready for pickup`}
              icon={<Schedule />}
              color="warning"
            />
          </Grid>
        </Grid>

        {/* Orders Section */}
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                Live Orders
              </Typography>

              {orders.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="textSecondary">
                    No active orders
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Orders will appear here when customers place them
                  </Typography>
                </Box>
              ) : (
                orders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onStatusUpdate={handleStatusUpdate}
                  />
                ))
              )}
            </Paper>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Order Summary
              </Typography>

              <List>
                <ListItem>
                  <ListItemText primary="New Orders" />
                  <Chip label={newOrdersCount} color="error" size="small" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Preparing" />
                  <Chip label={preparingCount} color="warning" size="small" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Ready for Pickup" />
                  <Chip label={readyCount} color="success" size="small" />
                </ListItem>
              </List>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                what3words Deliveries
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                Precise 3m x 3m location accuracy for South African townships
              </Typography>

              <Box sx={{ backgroundColor: '#E67E22', color: 'white', p: 2, borderRadius: 1, mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  📍 what3words Integration Active
                </Typography>
                <Typography variant="caption">
                  All delivery addresses show precise locations
                </Typography>
              </Box>

              <Button
                variant="outlined"
                fullWidth
                size="small"
                onClick={() => window.open('https://what3words.com/', '_blank')}
              >
                Learn about what3words
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default App;