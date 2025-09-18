import { Router } from 'express';
import { authMiddleware, requireRestaurantOwnership } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

router.use(authMiddleware);

// Get menu items for a restaurant
router.get('/:restaurantId/items', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Menu items endpoint' });
}));

// Create menu item
router.post('/:restaurantId/items', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Create menu item endpoint' });
}));

// Update menu item
router.put('/:restaurantId/items/:itemId', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Update menu item endpoint' });
}));

// Delete menu item
router.delete('/:restaurantId/items/:itemId', requireRestaurantOwnership, asyncHandler(async (req, res) => {
  res.json({ message: 'Delete menu item endpoint' });
}));

export default router;