import { Router } from 'express';
import { authMiddleware, requireRestaurantOwnership } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

router.use(authMiddleware);

// Get analytics data for restaurant
router.get('/:restaurantId', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Analytics endpoint' });
}));

export default router;