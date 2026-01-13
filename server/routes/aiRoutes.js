import express from 'express';
import {
  enhanceImage,
  generateBackground,
  textToImage,
  imageToVideo,
  textToVideo,
  generate3D,
  predictPerformance,
  getJobStatus,
  getUserJobs
} from '../controllers/aiController.js';
import { protect, checkCredits } from '../middlewares/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// AI generation endpoints
router.post('/enhance-image', checkCredits(1), enhanceImage);
router.post('/generate-background', checkCredits(2), generateBackground);
router.post('/text-to-image', checkCredits(3), textToImage);
router.post('/image-to-video', checkCredits(5), imageToVideo);
router.post('/text-to-video', checkCredits(7), textToVideo);
router.post('/generate-3d', checkCredits(10), generate3D);
router.post('/predict-performance', checkCredits(2), predictPerformance);

// Job management
router.get('/jobs', getUserJobs);
router.get('/jobs/:id', getJobStatus);

export default router;
