import { Router } from 'express';
import { dashboardStats, exportOrdersCsv } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();

router.get('/stats', protect, adminOnly, dashboardStats);
router.get('/export/orders.csv', protect, adminOnly, exportOrdersCsv);

export default router;
