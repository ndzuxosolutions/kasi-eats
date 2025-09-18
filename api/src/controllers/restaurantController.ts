import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { prisma } from '../config/database-mock';
import { redisUtils } from '../config/redis';
import { NotFoundError, ValidationError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

export const restaurantController = {
  // Get comprehensive dashboard data
  async getDashboardData(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }

    // Check cache first
    const cachedData = await redisUtils.getRestaurantCache(`dashboard:${restaurantId}`);
    if (cachedData) {
      res.json(cachedData);
      return;
    }

    // Get restaurant with related data
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
      include: {
        menuItems: {
          include: {
            orderItems: {
              where: {
                createdAt: {
                  gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
                }
              }
            }
          }
        },
        orders: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            }
          },
          include: {
            orderItems: true,
            address: true
          }
        },
        reviews: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            }
          },
          include: {
            customer: {
              include: {
                user: true
              }
            }
          }
        }
      }
    });

    if (!restaurant) {
      throw new NotFoundError('Restaurant not found');
    }

    // Calculate metrics
    const totalRevenue = restaurant.orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = restaurant.orders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate delivery success rate
    const deliveredOrders = restaurant.orders.filter(order => order.status === 'DELIVERED').length;
    const deliverySuccessRate = totalOrders > 0 ? (deliveredOrders / totalOrders) * 100 : 0;

    // Get revenue trend (last 7 days)
    const revenueTrend = await getRevenueTrend(restaurantId, 7);

    // Get top delivery areas
    const deliveryAreas = await getTopDeliveryAreas(restaurantId);

    // Get top performing items
    const topItems = restaurant.menuItems
      .map(item => ({
        id: item.id,
        name: item.name,
        orders: item.orderItems.length,
        revenue: item.orderItems.reduce((sum, orderItem) => sum + orderItem.totalPrice, 0),
        margin: ((item.price - (item.price * 0.3)) / item.price) * 100 // Simplified margin calculation
      }))
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 3);

    // Get recent feedback
    const recentFeedback = restaurant.reviews
      .filter(review => review.comment)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 3)
      .map(review => ({
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        customerName: `${review.customer.user.firstName} ${review.customer.user.lastName?.charAt(0)}.`,
        createdAt: review.createdAt
      }));

    // Calculate growth rates (simplified - comparing to previous period)
    const revenueGrowth = 12.5; // Placeholder
    const orderGrowth = 8.3; // Placeholder
    const avgOrderGrowth = 4.2; // Placeholder
    const deliveryGrowthRate = -1.2; // Placeholder

    const dashboardData = {
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        location: `${restaurant.city}, ${restaurant.province}`,
        avatar: restaurant.logo
      },
      metrics: {
        totalRevenue: {
          value: totalRevenue,
          growth: revenueGrowth,
          formatted: `R${totalRevenue.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`
        },
        totalOrders: {
          value: totalOrders,
          growth: orderGrowth
        },
        avgOrderValue: {
          value: avgOrderValue,
          growth: avgOrderGrowth,
          formatted: `R${avgOrderValue.toFixed(2)}`
        },
        deliverySuccessRate: {
          value: deliverySuccessRate,
          growth: deliveryGrowthRate,
          formatted: `${deliverySuccessRate.toFixed(1)}%`
        }
      },
      revenueTrend,
      deliveryAreas,
      topItems,
      recentFeedback,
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

    // Cache for 5 minutes
    await redisUtils.cacheRestaurantData(`dashboard:${restaurantId}`, dashboardData, 300);

    res.json(dashboardData);
  },

  // Get restaurant details
  async getRestaurant(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
      include: {
        menuCategories: {
          include: {
            menuItems: true
          }
        }
      }
    });

    if (!restaurant) {
      throw new NotFoundError('Restaurant not found');
    }

    res.json(restaurant);
  },

  // Update restaurant details
  async updateRestaurant(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const updateData = req.body;

    const restaurant = await prisma.restaurant.update({
      where: { id: restaurantId },
      data: updateData
    });

    // Invalidate cache
    await redisUtils.invalidateCache(`restaurant:${restaurantId}*`);

    res.json(restaurant);
  },

  // Get analytics data
  async getAnalytics(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const { period = 'last_30_days' } = req.query as { period?: string };

    // Calculate date range based on period
    const endDate = new Date();
    let startDate = new Date();

    switch (period) {
      case 'last_7_days':
        startDate.setDate(endDate.getDate() - 7);
        break;
      case 'last_30_days':
        startDate.setDate(endDate.getDate() - 30);
        break;
      case 'last_90_days':
        startDate.setDate(endDate.getDate() - 90);
        break;
      default:
        startDate.setDate(endDate.getDate() - 30);
    }

    const analytics = await getAnalyticsData(restaurantId, startDate, endDate);
    res.json({ period, data: analytics });
  },

  // Get restaurant orders
  async getOrders(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const { status, page = '1', limit = '20' } = req.query as { status?: string; page?: string; limit?: string };

    const whereClause: any = { restaurantId };
    if (status) {
      whereClause.status = status;
    }

    const orders = await prisma.order.findMany({
      where: whereClause,
      include: {
        customer: {
          include: {
            user: true
          }
        },
        address: true,
        orderItems: {
          include: {
            menuItem: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit)
    });

    const totalOrders = await prisma.order.count({ where: whereClause });

    res.json({
      orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalOrders,
        pages: Math.ceil(totalOrders / parseInt(limit))
      }
    });
  },

  // Update restaurant status
  async updateStatus(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const { isAcceptingOrders } = req.body;

    if (typeof isAcceptingOrders !== 'boolean') {
      throw new ValidationError('isAcceptingOrders must be a boolean');
    }

    const restaurant = await prisma.restaurant.update({
      where: { id: restaurantId },
      data: { isAcceptingOrders }
    });

    // Invalidate cache
    await redisUtils.invalidateCache(`restaurant:${restaurantId}*`);

    logger.info('Restaurant status updated', {
      restaurantId,
      isAcceptingOrders,
      updatedBy: req.user?.id
    });

    res.json({ success: true, isAcceptingOrders: restaurant.isAcceptingOrders });
  },

  // Get delivery areas
  async getDeliveryAreas(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }

    const deliveryAreas = await getTopDeliveryAreas(restaurantId);
    res.json(deliveryAreas);
  },

  // Get top performing items
  async getTopItems(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const { limit = '10' } = req.query as { limit?: string };

    const topItems = await prisma.menuItem.findMany({
      where: { restaurantId },
      include: {
        orderItems: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            }
          }
        }
      },
      take: parseInt(limit)
    });

    const itemsWithStats = topItems
      .map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        orders: item.orderItems.length,
        revenue: item.orderItems.reduce((sum, orderItem) => sum + orderItem.totalPrice, 0),
        averageRating: item.averageRating
      }))
      .sort((a, b) => b.orders - a.orders);

    res.json(itemsWithStats);
  },

  // Get customer feedback
  async getFeedback(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      throw new ValidationError('Restaurant ID is required');
    }
    const { page = '1', limit = '10' } = req.query as { page?: string; limit?: string };

    const reviews = await prisma.review.findMany({
      where: { restaurantId },
      include: {
        customer: {
          include: {
            user: true
          }
        },
        order: true
      },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: (parseInt(page) - 1) * parseInt(limit)
    });

    const totalReviews = await prisma.review.count({ where: { restaurantId } });

    const formattedReviews = reviews.map(review => ({
      id: review.id,
      rating: review.rating,
      comment: review.comment,
      customer: {
        name: `${review.customer.user.firstName} ${review.customer.user.lastName?.charAt(0) || ''}`,
        avatar: review.customer.user.avatar
      },
      orderNumber: review.order?.orderNumber,
      createdAt: review.createdAt
    }));

    res.json({
      reviews: formattedReviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalReviews,
        pages: Math.ceil(totalReviews / parseInt(limit))
      }
    });
  }
};

// Helper functions

async function getRevenueTrend(restaurantId: string, days: number) {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - days);

  const orders = await prisma.order.findMany({
    where: {
      restaurantId,
      createdAt: {
        gte: startDate,
        lte: endDate
      },
      status: 'DELIVERED'
    },
    select: {
      total: true,
      createdAt: true
    }
  });

  // Group by day
  const dailyRevenue = new Map<string, number>();

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(endDate.getDate() - i);
    const dateKey = date.toISOString().split('T')[0];
    if (dateKey) {
      dailyRevenue.set(dateKey, 0);
    }
  }

  orders.forEach(order => {
    const dateKey = order.createdAt.toISOString().split('T')[0];
    if (dateKey) {
      const current = dailyRevenue.get(dateKey) || 0;
      dailyRevenue.set(dateKey, current + order.total);
    }
  });

  return Array.from(dailyRevenue.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, revenue]) => ({
      date,
      revenue: revenue ?? 0,
      formatted: new Date(date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short'
      })
    }));
}

async function getTopDeliveryAreas(restaurantId: string) {
  // This would typically use PostGIS queries for spatial analysis
  // For now, we'll return mock data based on the schema
  const orders = await prisma.order.findMany({
    where: {
      restaurantId,
      createdAt: {
        gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
      }
    },
    include: {
      address: true
    }
  });

  // Group by city and calculate success rate
  const areaStats = new Map();

  orders.forEach(order => {
    const city = order.address.city;
    if (!areaStats.has(city)) {
      areaStats.set(city, {
        name: city,
        orders: 0,
        deliveredOrders: 0,
        what3words: order.address.what3words || `sample.words.${city.toLowerCase()}`
      });
    }

    const stats = areaStats.get(city);
    stats.orders++;
    if (order.status === 'DELIVERED') {
      stats.deliveredOrders++;
    }
  });

  return Array.from(areaStats.values())
    .map(area => ({
      ...area,
      successRate: area.orders > 0 ? (area.deliveredOrders / area.orders) * 100 : 0
    }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 5);
}

async function getAnalyticsData(restaurantId: string, startDate: Date, endDate: Date) {
  // This would include comprehensive analytics
  // For now, return structured data matching the frontend expectations

  const orders = await prisma.order.findMany({
    where: {
      restaurantId,
      createdAt: {
        gte: startDate,
        lte: endDate
      }
    },
    include: {
      orderItems: true
    }
  });

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const customerRetention = 68.5; // Placeholder

  return {
    overview: {
      revenueGrowth: 12.5,
      orderVolume: totalOrders,
      avgOrderValue,
      customerRetention
    },
    charts: {
      revenueTrend: await getRevenueTrend(restaurantId, 14),
      orderPatterns: [], // Would be populated with hourly/daily patterns
      deliveryAreas: await getTopDeliveryAreas(restaurantId)
    }
  };
}