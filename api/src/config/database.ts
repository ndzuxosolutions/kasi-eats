import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger';

// Prisma client instance
export const prisma = new PrismaClient({
  log: [
    {
      emit: 'event',
      level: 'query',
    },
    {
      emit: 'event',
      level: 'error',
    },
    {
      emit: 'event',
      level: 'warn',
    },
  ],
});

// Log Prisma queries in development
if (process.env.NODE_ENV === 'development') {
  prisma.$on('query', (e) => {
    logger.debug('Prisma Query:', {
      query: e.query,
      params: e.params,
      duration: `${e.duration}ms`
    });
  });
}

prisma.$on('error', (e) => {
  logger.error('Prisma Error:', e);
});

prisma.$on('warn', (e) => {
  logger.warn('Prisma Warning:', e);
});

// Database connection function
export async function connectDatabase(): Promise<void> {
  try {
    // Test the connection
    await prisma.$connect();
    logger.info('✅ Database connection established');

    // Run any pending migrations in production
    if (process.env.NODE_ENV === 'production') {
      logger.info('Running database migrations...');
      // Note: In production, migrations should be run as part of deployment
      // await prisma.$executeRaw`SELECT 1`; // Simple connectivity test
    }

  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    throw error;
  }
}

// Graceful shutdown
export async function disconnectDatabase(): Promise<void> {
  try {
    await prisma.$disconnect();
    logger.info('Database disconnected');
  } catch (error) {
    logger.error('Error disconnecting from database:', error);
  }
}

// Database health check
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    logger.error('Database health check failed:', error);
    return false;
  }
}

// PostGIS utility functions
export const spatialQueries = {
  // Calculate distance between two points using PostGIS
  distanceBetweenPoints: async (lat1: number, lng1: number, lat2: number, lng2: number): Promise<number> => {
    const result = await prisma.$queryRaw<[{ distance: number }]>`
      SELECT ST_Distance(
        ST_GeogFromText(${`POINT(${lng1} ${lat1})`}),
        ST_GeogFromText(${`POINT(${lng2} ${lat2})`})
      ) as distance
    `;
    return result[0]?.distance || 0;
  },

  // Find restaurants within delivery radius
  findRestaurantsInRadius: async (latitude: number, longitude: number, radiusKm: number = 10) => {
    return await prisma.$queryRaw`
      SELECT id, name, address, latitude, longitude,
             ST_Distance(
               ST_GeogFromText(${`POINT(${longitude} ${latitude})`}),
               ST_GeogFromText(CONCAT('POINT(', longitude, ' ', latitude, ')'))
             ) as distance
      FROM restaurants
      WHERE ST_DWithin(
        ST_GeogFromText(${`POINT(${longitude} ${latitude})`}),
        ST_GeogFromText(CONCAT('POINT(', longitude, ' ', latitude, ')')),
        ${radiusKm * 1000}
      )
      AND "isActive" = true
      AND "isAcceptingOrders" = true
      ORDER BY distance;
    `;
  },

  // Create spatial index on restaurant locations (to be run in migrations)
  createSpatialIndex: async () => {
    await prisma.$executeRaw`
      CREATE INDEX IF NOT EXISTS idx_restaurants_location
      ON restaurants USING GIST (ST_Point(longitude, latitude));
    `;
  }
};

export default prisma;