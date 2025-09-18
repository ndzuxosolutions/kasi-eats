import { PrismaClient } from '@prisma/client';
import { Order, Restaurant, User, CustomerProfile, MenuItem, MenuCategory } from '@prisma/client';

class DatabaseService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  async connect() {
    try {
      await this.prisma.$connect();
      console.log('✅ Database connected successfully');
    } catch (error) {
      console.error('❌ Database connection failed:', error);
      throw error;
    }
  }

  async disconnect() {
    await this.prisma.$disconnect();
  }

  // Restaurant operations
  async getRestaurantById(id: string): Promise<Restaurant | null> {
    return this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        owner: true,
        menuCategories: {
          include: {
            menuItems: true
          }
        },
        orders: {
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
  }

  async getRestaurantByKindeOrgId(kindeOrgId: string): Promise<Restaurant | null> {
    return this.prisma.restaurant.findUnique({
      where: { kindeOrgId },
      include: {
        owner: true,
        menuCategories: {
          include: {
            menuItems: true
          }
        }
      }
    });
  }

  // Dashboard analytics
  async getRestaurantDashboardData(restaurantId: string) {
    const restaurant = await this.getRestaurantById(restaurantId);
    if (!restaurant) {
      throw new Error('Restaurant not found');
    }

    // Get metrics for the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      totalRevenue,
      totalOrders,
      avgOrderValue,
      pendingOrders,
      recentOrders,
      popularItems
    ] = await Promise.all([
      this.getTotalRevenue(restaurantId, thirtyDaysAgo),
      this.getTotalOrders(restaurantId, thirtyDaysAgo),
      this.getAverageOrderValue(restaurantId, thirtyDaysAgo),
      this.getPendingOrders(restaurantId),
      this.getRecentOrders(restaurantId, 10),
      this.getPopularMenuItems(restaurantId, 5)
    ]);

    return {
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        location: `${restaurant.city}, ${restaurant.province}`,
        isActive: restaurant.isActive,
        isAcceptingOrders: restaurant.isAcceptingOrders,
        averageRating: restaurant.averageRating,
        totalReviews: restaurant.totalReviews
      },
      metrics: {
        totalRevenue: {
          value: totalRevenue,
          formatted: this.formatCurrency(totalRevenue)
        },
        totalOrders: {
          value: totalOrders,
          formatted: totalOrders.toString()
        },
        averageOrderValue: {
          value: avgOrderValue,
          formatted: this.formatCurrency(avgOrderValue)
        },
        pendingOrders: {
          value: pendingOrders,
          formatted: pendingOrders.toString()
        }
      },
      recentOrders,
      popularItems
    };
  }

  private async getTotalRevenue(restaurantId: string, since: Date): Promise<number> {
    const result = await this.prisma.order.aggregate({
      where: {
        restaurantId,
        createdAt: { gte: since },
        status: { in: ['DELIVERED'] }
      },
      _sum: {
        total: true
      }
    });
    return result._sum.total || 0;
  }

  private async getTotalOrders(restaurantId: string, since: Date): Promise<number> {
    return this.prisma.order.count({
      where: {
        restaurantId,
        createdAt: { gte: since }
      }
    });
  }

  private async getAverageOrderValue(restaurantId: string, since: Date): Promise<number> {
    const result = await this.prisma.order.aggregate({
      where: {
        restaurantId,
        createdAt: { gte: since },
        status: { in: ['DELIVERED'] }
      },
      _avg: {
        total: true
      }
    });
    return result._avg.total || 0;
  }

  private async getPendingOrders(restaurantId: string): Promise<number> {
    return this.prisma.order.count({
      where: {
        restaurantId,
        status: { in: ['PENDING', 'CONFIRMED', 'PREPARING'] }
      }
    });
  }

  private async getRecentOrders(restaurantId: string, limit: number) {
    const orders = await this.prisma.order.findMany({
      where: { restaurantId },
      include: {
        customer: {
          include: {
            user: true
          }
        },
        orderItems: {
          include: {
            menuItem: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    });

    return orders.map(order => ({
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: `${order.customer.user.firstName || ''} ${order.customer.user.lastName || ''}`.trim(),
      status: order.status,
      total: this.formatCurrency(order.total),
      createdAt: order.createdAt.toISOString(),
      itemCount: order.orderItems.length
    }));
  }

  private async getPopularMenuItems(restaurantId: string, limit: number) {
    const items = await this.prisma.menuItem.findMany({
      where: { restaurantId },
      orderBy: { orderCount: 'desc' },
      take: limit,
      include: {
        category: true
      }
    });

    return items.map(item => ({
      id: item.id,
      name: item.name,
      category: item.category?.name || 'No Category',
      price: this.formatCurrency(item.price),
      orderCount: item.orderCount,
      averageRating: item.averageRating
    }));
  }

  private formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  // Menu operations
  async getMenuItems(restaurantId: string) {
    return this.prisma.menuItem.findMany({
      where: { restaurantId },
      include: {
        category: true
      },
      orderBy: {
        category: {
          sortOrder: 'asc'
        }
      }
    });
  }

  async getMenuCategories(restaurantId: string) {
    return this.prisma.menuCategory.findMany({
      where: { restaurantId },
      include: {
        menuItems: true
      },
      orderBy: { sortOrder: 'asc' }
    });
  }

  async createMenuItem(data: any) {
    return this.prisma.menuItem.create({
      data,
      include: {
        category: true
      }
    });
  }

  async updateMenuItem(id: string, data: any) {
    return this.prisma.menuItem.update({
      where: { id },
      data,
      include: {
        category: true
      }
    });
  }

  async deleteMenuItem(id: string) {
    return this.prisma.menuItem.delete({
      where: { id }
    });
  }

  // Order operations
  async getOrders(restaurantId: string, status?: string) {
    return this.prisma.order.findMany({
      where: {
        restaurantId,
        ...(status && { status: status as any })
      },
      include: {
        customer: {
          include: {
            user: true
          }
        },
        orderItems: {
          include: {
            menuItem: true
          }
        },
        address: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async updateOrderStatus(id: string, status: string) {
    return this.prisma.order.update({
      where: { id },
      data: { status: status as any }
    });
  }
}

export const databaseService = new DatabaseService();