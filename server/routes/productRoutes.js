import express from 'express';
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  uploadProductImages,
  getProductAnalytics
} from '../controllers/productController.js';
import { protect } from '../middlewares/auth.js';
import { productValidation, validate } from '../middlewares/validator.js';
import upload from '../middlewares/upload.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
  .get(getProducts)
  .post(productValidation, validate, createProduct);

router.route('/:id')
  .get(getProduct)
  .put(updateProduct)
  .delete(deleteProduct);

router.post('/:id/images', upload.array('images', 10), uploadProductImages);
router.get('/:id/analytics', getProductAnalytics);

export default router;
