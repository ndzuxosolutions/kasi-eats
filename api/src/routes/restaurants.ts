import { Router } from 'express';
import { authMiddleware, requireRestaurantOwnership, AuthenticatedRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { restaurantController } from '../controllers/restaurantController';

const router = Router();

// All restaurant routes require authentication
router.use(authMiddleware);

// Get restaurant dashboard data
router.get(
  '/:restaurantId/dashboard',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getDashboardData)
);

// Get restaurant details
router.get(
  '/:restaurantId',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getRestaurant)
);

// Update restaurant details
router.put(
  '/:restaurantId',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.updateRestaurant)
);

// Get restaurant analytics
router.get(
  '/:restaurantId/analytics',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getAnalytics)
);

// Get restaurant orders
router.get(
  '/:restaurantId/orders',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getOrders)
);

// Update restaurant status (online/offline)
router.patch(
  '/:restaurantId/status',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.updateStatus)
);

// Get delivery areas
router.get(
  '/:restaurantId/delivery-areas',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getDeliveryAreas)
);

// Get top performing menu items
router.get(
  '/:restaurantId/top-items',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getTopItems)
);

// Get customer feedback
router.get(
  '/:restaurantId/feedback',
  requireRestaurantOwnership,
  asyncHandler(restaurantController.getFeedback)
);

export default router;