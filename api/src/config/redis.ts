import { createClient, RedisClientType } from 'redis';
import { logger } from '../utils/logger';
import { config } from './environment';

// Redis client instance
let redisClient: RedisClientType;

export async function connectRedis(): Promise<RedisClientType> {
  try {
    redisClient = createClient({
      url: config.redisUrl,
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 1000),
      },
    });

    redisClient.on('error', (error) => {
      logger.error('Redis Client Error:', error);
    });

    redisClient.on('connect', () => {
      logger.info('✅ Redis client connected');
    });

    redisClient.on('ready', () => {
      logger.info('✅ Redis client ready');
    });

    redisClient.on('end', () => {
      logger.info('Redis client connection ended');
    });

    await redisClient.connect();
    return redisClient;
  } catch (error) {
    logger.error('❌ Redis connection failed:', error);
    throw error;
  }
}

export function getRedisClient(): RedisClientType {
  if (!redisClient || !redisClient.isOpen) {
    throw new Error('Redis client not initialized or connected. Call connectRedis() first.');
  }
  return redisClient;
}

// Redis utility functions
export const redisUtils = {
  // Cache what3words API responses
  cacheWhat3wordsResult: async (words: string, data: any, ttlSeconds: number = 86400): Promise<void> => {
    try {
      const client = getRedisClient();
      await client.setEx(`w3w:${words}`, ttlSeconds, JSON.stringify(data));
    } catch (error) {
      logger.error('Error caching what3words result:', error);
    }
  },

  getWhat3wordsCache: async (words: string): Promise<any | null> => {
    try {
      const client = getRedisClient();
      const cached = await client.get(`w3w:${words}`);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      logger.error('Error getting what3words cache:', error);
      return null;
    }
  },

  // Session management
  setSession: async (sessionId: string, data: any, ttlSeconds: number = 3600): Promise<void> => {
    try {
      const client = getRedisClient();
      await client.setEx(`session:${sessionId}`, ttlSeconds, JSON.stringify(data));
    } catch (error) {
      logger.error('Error setting session:', error);
    }
  },

  getSession: async (sessionId: string): Promise<any | null> => {
    try {
      const client = getRedisClient();
      const session = await client.get(`session:${sessionId}`);
      return session ? JSON.parse(session) : null;
    } catch (error) {
      logger.error('Error getting session:', error);
      return null;
    }
  },

  deleteSession: async (sessionId: string): Promise<void> => {
    try {
      const client = getRedisClient();
      await client.del(`session:${sessionId}`);
    } catch (error) {
      logger.error('Error deleting session:', error);
    }
  },

  // Real-time order tracking
  setDriverLocation: async (driverId: string, latitude: number, longitude: number): Promise<void> => {
    try {
      const client = getRedisClient();
      await client.hSet(`driver:${driverId}:location`, {
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        timestamp: Date.now().toString()
      });
      await client.expire(`driver:${driverId}:location`, 3600); // 1 hour TTL
    } catch (error) {
      logger.error('Error setting driver location:', error);
    }
  },

  getDriverLocation: async (driverId: string): Promise<{ latitude: number; longitude: number; timestamp: number } | null> => {
    try {
      const client = getRedisClient();
      const location = await client.hGetAll(`driver:${driverId}:location`);
      if (location.latitude && location.longitude) {
        return {
          latitude: parseFloat(location.latitude),
          longitude: parseFloat(location.longitude),
          timestamp: parseInt(location.timestamp || '0') || Date.now()
        };
      }
      return null;
    } catch (error) {
      logger.error('Error getting driver location:', error);
      return null;
    }
  },

  // Rate limiting
  checkRateLimit: async (key: string, maxRequests: number, windowSeconds: number): Promise<boolean> => {
    try {
      const client = getRedisClient();
      const rateKey = `rate:${key}`;
      const current = await client.incr(rateKey);
      if (current === 1) {
        await client.expire(rateKey, windowSeconds);
      }
      return current <= maxRequests;
    } catch (error) {
      logger.error('Error checking rate limit:', error);
      return true; // Allow request if Redis is down
    }
  },

  // Cache restaurant data
  cacheRestaurantData: async (restaurantId: string, data: any, ttlSeconds: number = 300): Promise<void> => {
    try {
      const client = getRedisClient();
      await client.setEx(`restaurant:${restaurantId}`, ttlSeconds, JSON.stringify(data));
    } catch (error) {
      logger.error('Error caching restaurant data:', error);
    }
  },

  getRestaurantCache: async (restaurantId: string): Promise<any | null> => {
    try {
      const client = getRedisClient();
      const cached = await client.get(`restaurant:${restaurantId}`);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      logger.error('Error getting restaurant cache:', error);
      return null;
    }
  },

  // Invalidate cache
  invalidateCache: async (pattern: string): Promise<void> => {
    try {
      const client = getRedisClient();
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        await client.del(keys);
      }
    } catch (error) {
      logger.error('Error invalidating cache:', error);
    }
  }
};

export async function disconnectRedis(): Promise<void> {
  try {
    if (redisClient) {
      await redisClient.quit();
      logger.info('Redis client disconnected');
    }
  } catch (error) {
    logger.error('Error disconnecting Redis:', error);
  }
}

export default { getRedisClient, connectRedis, disconnectRedis };