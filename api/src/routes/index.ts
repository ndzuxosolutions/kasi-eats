import { Express } from 'express';
import authRoutes from './auth';
import restaurantRoutes from './restaurants';
import menuRoutes from './menu';
import orderRoutes from './orders';
import analyticsRoutes from './analytics';
import customerRoutes from './customers';

export function setupRoutes(app: Express): void {
  // API prefix
  const API_PREFIX = '/api/v1';

  // Auth routes
  app.use(`${API_PREFIX}/auth`, authRoutes);

  // Restaurant management routes
  app.use(`${API_PREFIX}/restaurants`, restaurantRoutes);

  // Menu management routes
  app.use(`${API_PREFIX}/menu`, menuRoutes);

  // Order management routes
  app.use(`${API_PREFIX}/orders`, orderRoutes);

  // Analytics routes
  app.use(`${API_PREFIX}/analytics`, analyticsRoutes);

  // Customer management routes
  app.use(`${API_PREFIX}/customers`, customerRoutes);

  // Health check at root level
  app.get('/health', (req, res) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  });
}