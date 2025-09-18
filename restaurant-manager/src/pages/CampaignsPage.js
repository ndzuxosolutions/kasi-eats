import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  Fab
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Campaign as CampaignIcon,
  TrendingUp,
  Visibility,
  MonetizationOn,
  People,
  Analytics
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockCampaignData, mockCustomerData } from '../utils/mockData';

const CampaignsPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const { activeCampaigns, draftCampaigns, campaignPerformance } = mockCampaignData;
  const { segments } = mockCustomerData;

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditCampaign = (campaign) => {
    setSelectedCampaign(campaign);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampaign(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'paused': return 'warning';
      case 'draft': return 'default';
      case 'completed': return 'info';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'discount': return '🏷️';
      case 'free_delivery': return '🚚';
      case 'buy_one_get_one': return '🎁';
      case 'minimum_order': return '📦';
      case 'new_customer': return '👋';
      default: return '🎯';
    }
  };

  // Mock campaign performance data
  const campaignTrendData = [
    { date: '2025-09-01', clicks: 245, conversions: 28, revenue: 2340 },
    { date: '2025-09-02', clicks: 289, conversions: 34, revenue: 2890 },
    { date: '2025-09-03', clicks: 321, conversions: 41, revenue: 3210 },
    { date: '2025-09-04', clicks: 298, conversions: 38, revenue: 2980 },
    { date: '2025-09-05', clicks: 356, conversions: 45, revenue: 3560 },
    { date: '2025-09-06', clicks: 312, conversions: 39, revenue: 3120 },
    { date: '2025-09-07', clicks: 378, conversions: 48, revenue: 3780 }
  ];

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  // Campaign Edit Dialog
  const CampaignEditDialog = () => (
    <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
      <DialogTitle>
        {selectedCampaign ? `Edit ${selectedCampaign.name}` : 'Create New Campaign'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Campaign Name"
              defaultValue={selectedCampaign?.name || ''}
              placeholder="e.g., Weekend Special Offer"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Campaign Type</InputLabel>
              <Select
                defaultValue={selectedCampaign?.type || ''}
                label="Campaign Type"
              >
                <MenuItem value="discount">Percentage Discount</MenuItem>
                <MenuItem value="free_delivery">Free Delivery</MenuItem>
                <MenuItem value="buy_one_get_one">Buy One Get One</MenuItem>
                <MenuItem value="minimum_order">Minimum Order Discount</MenuItem>
                <MenuItem value="new_customer">New Customer Offer</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Discount Percentage"
              type="number"
              defaultValue={selectedCampaign?.discountPercentage || ''}
              InputProps={{ endAdornment: '%' }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Budget"
              type="number"
              defaultValue={selectedCampaign?.budget || ''}
              InputProps={{ startAdornment: 'R' }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Start Date"
              type="date"
              defaultValue={selectedCampaign?.startDate || ''}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="End Date"
              type="date"
              defaultValue={selectedCampaign?.endDate || ''}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Target Segment</InputLabel>
              <Select
                defaultValue={selectedCampaign?.targetSegment || ''}
                label="Target Segment"
              >
                {segments.map(segment => (
                  <MenuItem key={segment.id} value={segment.id}>
                    {segment.name} ({segment.count} customers)
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={<Switch defaultChecked={selectedCampaign?.status === 'active'} />}
              label="Launch campaign immediately"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseDialog}>Cancel</Button>
        <Button variant="outlined">Save as Draft</Button>
        <Button variant="contained">Launch Campaign</Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Marketing Campaigns
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create, manage, and analyze your promotional campaigns
        </Typography>
      </Box>

      {/* Campaign Performance Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 600, color: '#06c167' }}>
                    {campaignPerformance.activeCampaigns}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Campaigns
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#06c167' }}>
                  <CampaignIcon />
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
                    {campaignPerformance.totalROI.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average ROI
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
                    {campaignPerformance.avgClickThroughRate.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Click Rate
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#1976d2' }}>
                  <Visibility />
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
                    R{campaignPerformance.totalRevenue.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Revenue
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: '#9c27b0' }}>
                  <MonetizationOn />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Campaign Management Tabs */}
      <Paper sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Active Campaigns" />
            <Tab label="Draft Campaigns" />
            <Tab label="Campaign Performance" />
            <Tab label="A/B Testing" />
          </Tabs>
        </Box>

        {/* Active Campaigns Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {activeCampaigns.map((campaign) => (
                <Grid item xs={12} md={6} lg={4} key={campaign.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Typography variant="h6" sx={{ mr: 1 }}>
                            {getTypeIcon(campaign.type)}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {campaign.name}
                          </Typography>
                        </Box>
                        <Chip
                          label={campaign.status}
                          color={getStatusColor(campaign.status)}
                          size="small"
                        />
                      </Box>

                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {campaign.type === 'discount' && `${campaign.discountPercentage}% off all orders`}
                        {campaign.type === 'free_delivery' && 'Free delivery on all orders'}
                      </Typography>

                      <Box sx={{ my: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Period: {new Date(campaign.startDate).toLocaleDateString('en-ZA')} - {new Date(campaign.endDate).toLocaleDateString('en-ZA')}
                        </Typography>
                      </Box>

                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Orders</Typography>
                          <Typography variant="h6" sx={{ color: '#06c167' }}>
                            {campaign.totalOrders}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">Revenue</Typography>
                          <Typography variant="h6" sx={{ color: '#ff6900' }}>
                            R{campaign.totalRevenue.toLocaleString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">CTR</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {campaign.clickThroughRate}%
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">ROI</Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600, color: '#06c167' }}>
                            {campaign.roi}%
                          </Typography>
                        </Grid>
                      </Grid>

                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Budget Used
                          </Typography>
                          <Typography variant="body2">
                            R{campaign.spent.toLocaleString()} / R{campaign.budget.toLocaleString()}
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={(campaign.spent / campaign.budget) * 100}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: '#f0f0f0',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: (campaign.spent / campaign.budget) > 0.8 ? '#ff6900' : '#06c167'
                            }
                          }}
                        />
                      </Box>
                    </CardContent>
                    <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                      <Box>
                        <IconButton size="small" onClick={() => handleEditCampaign(campaign)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton size="small">
                          <PauseIcon />
                        </IconButton>
                      </Box>
                      <Button size="small" variant="outlined">
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </TabPanel>

        {/* Draft Campaigns Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {draftCampaigns.map((campaign) => (
                <Grid item xs={12} md={6} lg={4} key={campaign.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Typography variant="h6" sx={{ mr: 1 }}>
                            {getTypeIcon(campaign.type)}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {campaign.name}
                          </Typography>
                        </Box>
                        <Chip
                          label="Draft"
                          color="default"
                          size="small"
                        />
                      </Box>

                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {campaign.type === 'buy_one_get_one' && 'Buy one main dish, get one free'}
                      </Typography>

                      <Box sx={{ my: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Planned: {new Date(campaign.plannedStartDate).toLocaleDateString('en-ZA')} - {new Date(campaign.plannedEndDate).toLocaleDateString('en-ZA')}
                        </Typography>
                      </Box>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">Estimated Budget</Typography>
                        <Typography variant="h6" sx={{ color: '#1976d2' }}>
                          R{campaign.estimatedBudget.toLocaleString()}
                        </Typography>
                      </Box>
                    </CardContent>
                    <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                      <Box>
                        <IconButton size="small" onClick={() => handleEditCampaign(campaign)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                      <Button size="small" variant="contained" startIcon={<PlayIcon />}>
                        Launch
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}

              {/* Add New Campaign Card */}
              <Grid item xs={12} md={6} lg={4}>
                <Card sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px dashed #ccc',
                  bgcolor: 'transparent',
                  cursor: 'pointer'
                }} onClick={() => setOpenDialog(true)}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <AddIcon sx={{ fontSize: 48, color: '#ccc', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      Create New Campaign
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Campaign Performance Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <Typography variant="h6" gutterBottom>
                  Campaign Performance Trends
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis />
                    <Tooltip
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-ZA')}
                    />
                    <Line
                      type="monotone"
                      dataKey="clicks"
                      stroke="#1976d2"
                      strokeWidth={2}
                      name="Clicks"
                    />
                    <Line
                      type="monotone"
                      dataKey="conversions"
                      stroke="#06c167"
                      strokeWidth={2}
                      name="Conversions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Grid>
              <Grid item xs={12} lg={4}>
                <Typography variant="h6" gutterBottom>
                  Campaign Comparison
                </Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Campaign</TableCell>
                        <TableCell align="right">ROI</TableCell>
                        <TableCell align="right">Revenue</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {activeCampaigns.map((campaign) => (
                        <TableRow key={campaign.id}>
                          <TableCell>{campaign.name}</TableCell>
                          <TableCell align="right">
                            <Chip
                              label={`${campaign.roi}%`}
                              color={campaign.roi > 300 ? 'success' : 'warning'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell align="right">
                            R{campaign.totalRevenue.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* A/B Testing Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              A/B Testing (Coming Soon)
            </Typography>
            <Paper sx={{ p: 4, textAlign: 'center', bgcolor: '#f5f5f5' }}>
              <Analytics sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                A/B Testing Feature
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Test different campaign variations to optimize performance.
                This feature will be available in the next update.
              </Typography>
            </Paper>
          </Box>
        </TabPanel>
      </Paper>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add campaign"
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        onClick={() => setOpenDialog(true)}
      >
        <AddIcon />
      </Fab>

      {/* Campaign Edit Dialog */}
      <CampaignEditDialog />
    </Box>
  );
};

export default CampaignsPage;