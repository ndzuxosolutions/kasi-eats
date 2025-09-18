import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

router.use(authMiddleware);

// Get orders (with filters)
router.get('/', asyncHandler(async (req, res) => {
  res.json({ message: 'Orders endpoint' });
}));

// Get order by ID
router.get('/:orderId', asyncHandler(async (req, res) => {
  res.json({ message: 'Order details endpoint' });
}));

// Update order status
router.patch('/:orderId/status', asyncHandler(async (req, res) => {
  res.json({ message: 'Update order status endpoint' });
}));

export default router;