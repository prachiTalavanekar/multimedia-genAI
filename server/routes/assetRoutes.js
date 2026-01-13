import express from 'express';
import {
  getAssets,
  getAsset,
  updateAsset,
  deleteAsset,
  downloadAsset
} from '../controllers/assetController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/', getAssets);
router.get('/:id', getAsset);
router.put('/:id', updateAsset);
router.delete('/:id', deleteAsset);
router.get('/:id/download', downloadAsset);

export default router;
