import { Router } from 'express';
import {
  addRecentlyViewed,
  myProfile,
  toggleWishlist,
  updateAddresses
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/me', protect, myProfile);
router.put('/addresses', protect, updateAddresses);
router.post('/wishlist/:productId', protect, toggleWishlist);
router.post('/recently-viewed/:productId', protect, addRecentlyViewed);

export default router;
