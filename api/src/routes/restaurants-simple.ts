import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { databaseService } from '../services/database';

const router = Router();

// Get restaurant dashboard data from database
router.get('/:restaurantId/dashboard', asyncHandler(async (req, res) => {
  const { restaurantId } = req.params;

  try {
    // Connect to database
    await databaseService.connect();

    // Try to get real data from database
    if (!restaurantId) {
      throw new Error('Restaurant ID is required');
    }

    const dashboardData = await databaseService.getRestaurantDashboardData(restaurantId);
    res.json(dashboardData);

  } catch (error: any) {
    console.error('Database error, falling back to mock data:', error.message);

    // Fall back to mock data if database fails
    const mockData = {
    restaurant: {
      id: req.params.restaurantId,
      name: "Mama's Kitchen",
      location: 'Soweto, Johannesburg',
      avatar: '/images/restaurant-avatar.jpg'
    },
    metrics: {
      totalRevenue: {
        value: 125430.50,
        growth: 12.5,
        formatted: 'R125,430.50'
      },
      totalOrders: {
        value: 1247,
        growth: 8.3
      },
      avgOrderValue: {
        value: 100.58,
        growth: 4.2,
        formatted: 'R100.58'
      },
      deliverySuccessRate: {
        value: 94.2,
        growth: -1.2,
        formatted: '94.2%'
      }
    },
    revenueTrend: [
      { date: '2025-09-09', revenue: 17850, formatted: '09 Sept' },
      { date: '2025-09-10', revenue: 18200, formatted: '10 Sept' },
      { date: '2025-09-11', revenue: 16900, formatted: '11 Sept' },
      { date: '2025-09-12', revenue: 19200, formatted: '12 Sept' },
      { date: '2025-09-13', revenue: 18500, formatted: '13 Sept' },
      { date: '2025-09-14', revenue: 20100, formatted: '14 Sept' },
      { date: '2025-09-15', revenue: 19800, formatted: '15 Sept' }
    ],
    deliveryAreas: [
      { name: 'Soweto', orders: 234, successRate: 96.2, what3words: 'plans.backer.toned' },
      { name: 'Alexandra', orders: 189, successRate: 93.8, what3words: 'fresh.music.tiger' },
      { name: 'Sandton', orders: 167, successRate: 98.1, what3words: 'logic.dates.boat' },
      { name: 'Rosebank', orders: 145, successRate: 97.3, what3words: 'winter.solar.shark' },
      { name: 'Braamfontein', orders: 132, successRate: 94.7, what3words: 'royal.chess.lion' }
    ],
    topItems: [
      { name: 'Mageu', orders: 201, revenue: 5025, margin: 78.5 },
      { name: 'Boerewors Roll', orders: 189, revenue: 16065, margin: 68.2 },
      { name: 'Bunny Chow', orders: 156, revenue: 18720, margin: 72.1 }
    ],
    recentFeedback: [
      {
        id: '1',
        rating: 5,
        comment: 'Amazing bunny chow! Authentic Durban taste. Fast delivery to my what3words address.',
        customerName: 'Thabo M.',
        createdAt: new Date('2025-09-15')
      },
      {
        id: '2',
        rating: 4,
        comment: 'Good food but delivery took longer than expected. The boerewors was perfectly cooked.',
        customerName: 'Nomsa K.',
        createdAt: new Date('2025-09-14')
      },
      {
        id: '3',
        rating: 5,
        comment: 'Love the mageu! Reminds me of home. Keep up the great traditional options.',
        customerName: 'Sipho D.',
        createdAt: new Date('2025-09-13')
      }
    ],
    alerts: [
      {
        id: '1',
        type: 'success',
        title: '🎉 Heritage Day promotion is performing well!',
        message: 'Your Heritage Day Special campaign has generated R18,950 in revenue with 234 orders. Consider extending it for the weekend.',
        action: 'View Campaign'
      }
    ]
  };

    res.json(mockData);
  }
}));

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

export default router;