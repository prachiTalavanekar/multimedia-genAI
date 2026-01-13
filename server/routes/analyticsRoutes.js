import express from 'express';
import {
  getDashboard,
  getProductAnalytics,
  createAnalytics
} from '../controllers/analyticsController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/dashboard', getDashboard);
router.get('/product/:productId', getProductAnalytics);
router.post('/', createAnalytics);

export default router;
