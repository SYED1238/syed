import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  listProducts,
  productDetails,
  productSuggestions,
  relatedProducts,
  updateProduct
} from '../controllers/productController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();

router.get('/', listProducts);
router.get('/suggestions/search', productSuggestions);
router.get('/:id', productDetails);
router.get('/:id/related', relatedProducts);
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;
