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
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  IconButton,
  LinearProgress
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  AccountBalance,
  Receipt,
  MonetizationOn,
  Assessment,
  Download,
  DateRange,
  CreditCard,
  LocalAtm
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const FinancePage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [timePeriod, setTimePeriod] = useState('last_30_days');

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Mock financial data
  const financialOverview = {
    totalRevenue: 125430.50,
    netIncome: 78520.25,
    totalExpenses: 46910.25,
    profitMargin: 62.6,
    averageOrderValue: 100.58,
    totalOrders: 1247,
    commission: 18814.58,
    taxableIncome: 78520.25
  };

  const revenueData = [
    { date: '2025-08-15', revenue: 3420.50, expenses: 2105.30, profit: 1315.20 },
    { date: '2025-08-16', revenue: 4100.25, expenses: 2525.15, profit: 1575.10 },
    { date: '2025-08-17', revenue: 3890.75, expenses: 2395.86, profit: 1494.89 },
    { date: '2025-08-18', revenue: 4250.00, expenses: 2617.50, profit: 1632.50 },
    { date: '2025-08-19', revenue: 3950.25, expenses: 2432.65, profit: 1517.60 },
    { date: '2025-08-20', revenue: 4680.50, expenses: 2883.11, profit: 1797.39 },
    { date: '2025-08-21', revenue: 5120.75, expenses: 3154.46, profit: 1966.29 },
    { date: '2025-09-01', revenue: 4890.25, expenses: 3011.65, profit: 1878.60 },
    { date: '2025-09-02', revenue: 5250.00, expenses: 3237.50, profit: 2012.50 },
    { date: '2025-09-03', revenue: 4750.50, expenses: 2926.31, profit: 1824.19 },
    { date: '2025-09-04', revenue: 5680.25, expenses: 3501.35, profit: 2178.90 },
    { date: '2025-09-05', revenue: 6100.75, expenses: 3762.46, profit: 2338.29 },
    { date: '2025-09-06', revenue: 5890.50, expenses: 3629.81, profit: 2260.69 },
    { date: '2025-09-07', revenue: 6450.25, expenses: 3977.65, profit: 2472.60 }
  ];

  const expenseBreakdown = [
    { category: 'Ingredients', amount: 28546.30, percentage: 60.8, color: '#06c167' },
    { category: 'Labor', amount: 9382.10, percentage: 20.0, color: '#ff6900' },
    { category: 'Utilities', amount: 3745.85, percentage: 8.0, color: '#1976d2' },
    { category: 'Marketing', amount: 2807.89, percentage: 6.0, color: '#9c27b0' },
    { category: 'Other', amount: 2428.11, percentage: 5.2, color: '#f44336' }
  ];

  const paymentMethodData = [
    { method: 'Cash', amount: 62715.25, percentage: 50.0, transactions: 623, color: '#06c167' },
    { method: 'PayFast', amount: 31357.63, percentage: 25.0, transactions: 312, color: '#ff6900' },
    { method: 'Card', amount: 20071.28, percentage: 16.0, transactions: 187, color: '#1976d2' },
    { method: 'Peach', amount: 8778.23, percentage: 7.0, transactions: 89, color: '#9c27b0' },
    { method: 'Other', amount: 2508.11, percentage: 2.0, transactions: 36, color: '#f44336' }
  ];

  const monthlyComparison = [
    { month: 'Jun', revenue: 98450, expenses: 60720, profit: 37730 },
    { month: 'Jul', revenue: 112380, expenses: 69274, profit: 43106 },
    { month: 'Aug', revenue: 125430, expenses: 77265, profit: 48165 },
    { month: 'Sep', revenue: 135890, expenses: 83699, profit: 52191 }
  ];

  // Recent transactions
  const recentTransactions = [
    {
      id: 'TXN-001',
      date: '2025-09-14',
      description: 'Order #KE-001234 - Thabo M.',
      amount: 145.50,
      type: 'income',
      method: 'PayFast',
      status: 'completed'
    },
    {
      id: 'TXN-002',
      date: '2025-09-14',
      description: 'Ingredient Purchase - Fresh Produce',
      amount: -850.75,
      type: 'expense',
      method: 'Card',
      status: 'completed'
    },
    {
      id: 'TXN-003',
      date: '2025-09-13',
      description: 'Order #KE-001233 - Nomsa K.',
      amount: 285.25,
      type: 'income',
      method: 'Cash',
      status: 'completed'
    },
    {
      id: 'TXN-004',
      date: '2025-09-13',
      description: 'Marketing Campaign - Facebook Ads',
      amount: -450.00,
      type: 'expense',
      method: 'Card',
      status: 'completed'
    },
    {
      id: 'TXN-005',
      date: '2025-09-12',
      description: 'Order #KE-001232 - Sipho D.',
      amount: 95.75,
      type: 'income',
      method: 'Peach',
      status: 'completed'
    }
  ];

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
          Financial Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track your restaurant's financial performance and manage expenses
        </Typography>
      </Box>

      {/* Financial Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#06c167' }}>
                    R{financialOverview.totalRevenue.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Revenue
                  </Typography>
                  <Chip
                    icon={<TrendingUp sx={{ fontSize: 16 }} />}
                    label="+12.5%"
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>
                <Avatar sx={{ bgcolor: '#06c167' }}>
                  <MonetizationOn />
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
                    R{financialOverview.netIncome.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Net Income
                  </Typography>
                  <Chip
                    icon={<TrendingUp sx={{ fontSize: 16 }} />}
                    label="+8.3%"
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>
                <Avatar sx={{ bgcolor: '#1976d2' }}>
                  <AccountBalance />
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
                    R{financialOverview.totalExpenses.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Expenses
                  </Typography>
                  <Chip
                    icon={<TrendingDown sx={{ fontSize: 16 }} />}
                    label="-2.1%"
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>
                <Avatar sx={{ bgcolor: '#ff6900' }}>
                  <Receipt />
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
                    {financialOverview.profitMargin.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Profit Margin
                  </Typography>
                  <Chip
                    icon={<TrendingUp sx={{ fontSize: 16 }} />}
                    label="+4.2%"
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>
                <Avatar sx={{ bgcolor: '#9c27b0' }}>
                  <Assessment />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Time Period Control */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Time Period</InputLabel>
              <Select
                value={timePeriod}
                label="Time Period"
                onChange={(e) => setTimePeriod(e.target.value)}
              >
                <MenuItem value="last_7_days">Last 7 Days</MenuItem>
                <MenuItem value="last_30_days">Last 30 Days</MenuItem>
                <MenuItem value="last_3_months">Last 3 Months</MenuItem>
                <MenuItem value="last_year">Last Year</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              startIcon={<DateRange />}
              fullWidth
            >
              Custom Date Range
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              startIcon={<Download />}
              fullWidth
            >
              Export Financial Report
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Financial Tabs */}
      <Paper sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Revenue & Profit" />
            <Tab label="Expenses" />
            <Tab label="Payment Methods" />
            <Tab label="Transactions" />
          </Tabs>
        </Box>

        {/* Revenue & Profit Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <Typography variant="h6" gutterBottom>
                  Revenue & Profit Trend
                </Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis />
                    <Tooltip
                      formatter={(value, name) => [`R${value.toLocaleString()}`, name === 'revenue' ? 'Revenue' : name === 'profit' ? 'Profit' : 'Expenses']}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-ZA')}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#06c167"
                      strokeWidth={3}
                      name="Revenue"
                    />
                    <Line
                      type="monotone"
                      dataKey="profit"
                      stroke="#1976d2"
                      strokeWidth={3}
                      name="Profit"
                    />
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke="#ff6900"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Expenses"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Grid>
              <Grid item xs={12} lg={4}>
                <Typography variant="h6" gutterBottom>
                  Monthly Comparison
                </Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={monthlyComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `R${value.toLocaleString()}`} />
                    <Bar dataKey="revenue" fill="#06c167" name="Revenue" />
                    <Bar dataKey="profit" fill="#1976d2" name="Profit" />
                  </BarChart>
                </ResponsiveContainer>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Expenses Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Expense Breakdown
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="amount"
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `R${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Expense Details
                </Typography>
                <Box sx={{ space: 2 }}>
                  {expenseBreakdown.map((expense, index) => (
                    <Paper key={expense.category} sx={{ p: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {expense.category}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          R{expense.amount.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          {expense.percentage}% of total expenses
                        </Typography>
                        <Chip
                          label={expense.percentage > 50 ? 'High' : expense.percentage > 20 ? 'Medium' : 'Low'}
                          color={expense.percentage > 50 ? 'error' : expense.percentage > 20 ? 'warning' : 'success'}
                          size="small"
                        />
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={expense.percentage}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          bgcolor: '#f0f0f0',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: expense.color
                          }
                        }}
                      />
                    </Paper>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Payment Methods Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Revenue by Payment Method
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={paymentMethodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="method" />
                    <YAxis />
                    <Tooltip formatter={(value) => `R${value.toLocaleString()}`} />
                    <Bar dataKey="amount" fill="#06c167" />
                  </BarChart>
                </ResponsiveContainer>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" gutterBottom>
                  Payment Method Analysis
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Method</TableCell>
                        <TableCell align="right">Revenue</TableCell>
                        <TableCell align="right">Transactions</TableCell>
                        <TableCell align="right">Avg Value</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paymentMethodData.map((method) => (
                        <TableRow key={method.method}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar sx={{ bgcolor: method.color, mr: 2, width: 32, height: 32 }}>
                                {method.method === 'Cash' ? <LocalAtm sx={{ fontSize: 16 }} /> : <CreditCard sx={{ fontSize: 16 }} />}
                              </Avatar>
                              {method.method}
                            </Box>
                          </TableCell>
                          <TableCell align="right">R{method.amount.toLocaleString()}</TableCell>
                          <TableCell align="right">{method.transactions}</TableCell>
                          <TableCell align="right">R{(method.amount / method.transactions).toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Transactions Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Transactions
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Method</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        {new Date(transaction.date).toLocaleDateString('en-ZA')}
                      </TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell align="right">
                        <Typography
                          variant="body2"
                          sx={{
                            color: transaction.type === 'income' ? '#06c167' : '#ff6900',
                            fontWeight: 600
                          }}
                        >
                          {transaction.type === 'income' ? '+' : ''}R{Math.abs(transaction.amount).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={transaction.method} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={transaction.status}
                          color={transaction.status === 'completed' ? 'success' : 'warning'}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default FinancePage;