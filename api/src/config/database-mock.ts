// Mock database connection for development
import { logger } from '../utils/logger';

export async function connectDatabase(): Promise<void> {
  try {
    logger.info('✅ Mock database connection established');
  } catch (error) {
    logger.error('❌ Mock database connection failed:', error);
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  logger.info('Mock database disconnected');
}

export async function checkDatabaseHealth(): Promise<boolean> {
  return true;
}

// Mock Prisma for testing
export const prisma = {
  restaurant: {
    findUnique: async (options: any) => ({
      id: 'rest-123',
      name: "Mama's Kitchen",
      city: 'Soweto',
      province: 'Gauteng',
      logo: '/images/restaurant-avatar.jpg',
      orders: [],
      menuItems: [],
      reviews: []
    }),
    update: async (options: any) => ({
      id: options.where.id,
      isAcceptingOrders: options.data.isAcceptingOrders
    })
  },
  user: {
    findUnique: async (options: any) => ({
      id: 'user-123',
      kindeId: 'kinde-user-123',
      email: 'user@example.com',
      firstName: 'Test',
      lastName: 'User'
    })
  },
  order: {
    findMany: async (options: any) => [],
    count: async (options: any) => 0
  },
  review: {
    findMany: async (options: any) => [],
    count: async (options: any) => 0
  },
  menuItem: {
    findMany: async (options: any) => []
  },
  $queryRaw: async (query: any) => []
};