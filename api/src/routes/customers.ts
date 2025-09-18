import { Router } from 'express';
import { authMiddleware, requireRestaurantOwnership } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

router.use(authMiddleware);

// Get customers for restaurant
router.get('/:restaurantId', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Customers endpoint' });
}));

export default router;