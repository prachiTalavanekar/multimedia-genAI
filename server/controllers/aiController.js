import axios from 'axios';
import AIJob from '../models/AIJob.js';
import Product from '../models/Product.js';
import Asset from '../models/Asset.js';
import User from '../models/User.js';

// Helper function to call AI microservices
const callAIService = async (endpoint, data) => {
  try {
    const response = await axios.post(endpoint, data, {
      timeout: 300000, // 5 minutes timeout
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'AI service error');
  }
};

// @desc    Enhance product image
// @route   POST /api/ai/enhance-image
// @access  Private
export const enhanceImage = async (req, res, next) => {
  try {
    const { productId, imageUrl, enhancementType } = req.body;

    // Create AI job
    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'image-enhancement',
      status: 'queued',
      inputData: {
        sourceUrl: imageUrl,
        parameters: { enhancementType }
      },
      aiServiceEndpoint: process.env.AI_IMAGE_ENHANCEMENT_URL
    });

    // Deduct credits
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -1 }
    });

    // Process asynchronously
    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Image enhancement job queued',
      jobId: aiJob._id,
      status: aiJob.status
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate background for product
// @route   POST /api/ai/generate-background
// @access  Private
export const generateBackground = async (req, res, next) => {
  try {
    const { productId, imageUrl, backgroundStyle, prompt } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'background-generation',
      status: 'queued',
      inputData: {
        sourceUrl: imageUrl,
        prompt,
        parameters: { backgroundStyle }
      },
      aiServiceEndpoint: process.env.AI_BACKGROUND_GEN_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -2 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Background generation job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate image from text
// @route   POST /api/ai/text-to-image
// @access  Private
export const textToImage = async (req, res, next) => {
  try {
    const { productId, prompt, style, dimensions } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'text-to-image',
      status: 'queued',
      inputData: {
        prompt,
        parameters: { style, dimensions }
      },
      aiServiceEndpoint: process.env.AI_TEXT_TO_IMAGE_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -3 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Text-to-image generation job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Convert image to video
// @route   POST /api/ai/image-to-video
// @access  Private
export const imageToVideo = async (req, res, next) => {
  try {
    const { productId, imageUrl, duration, animationType } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'image-to-video',
      status: 'queued',
      inputData: {
        sourceUrl: imageUrl,
        parameters: { duration, animationType }
      },
      aiServiceEndpoint: process.env.AI_IMAGE_TO_VIDEO_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -5 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Image-to-video conversion job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate video from text
// @route   POST /api/ai/text-to-video
// @access  Private
export const textToVideo = async (req, res, next) => {
  try {
    const { productId, prompt, duration, style } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'text-to-video',
      status: 'queued',
      inputData: {
        prompt,
        parameters: { duration, style }
      },
      aiServiceEndpoint: process.env.AI_TEXT_TO_VIDEO_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -7 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Text-to-video generation job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate 3D visualization
// @route   POST /api/ai/generate-3d
// @access  Private
export const generate3D = async (req, res, next) => {
  try {
    const { productId, imageUrl, modelType } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: '3d-visualization',
      status: 'queued',
      inputData: {
        sourceUrl: imageUrl,
        parameters: { modelType }
      },
      aiServiceEndpoint: process.env.AI_3D_VISUALIZATION_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -10 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: '3D visualization job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Predict content performance
// @route   POST /api/ai/predict-performance
// @access  Private
export const predictPerformance = async (req, res, next) => {
  try {
    const { productId, assetUrl, platform, targetAudience } = req.body;

    const aiJob = await AIJob.create({
      user: req.user.id,
      product: productId,
      jobType: 'performance-prediction',
      status: 'queued',
      inputData: {
        sourceUrl: assetUrl,
        parameters: { platform, targetAudience }
      },
      aiServiceEndpoint: process.env.AI_ANALYTICS_URL
    });

    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'subscription.creditsRemaining': -2 }
    });

    processAIJob(aiJob._id);

    res.status(202).json({
      success: true,
      message: 'Performance prediction job queued',
      jobId: aiJob._id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get AI job status
// @route   GET /api/ai/jobs/:id
// @access  Private
export const getJobStatus = async (req, res, next) => {
  try {
    const job = await AIJob.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check ownership
    if (job.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all AI jobs for user
// @route   GET /api/ai/jobs
// @access  Private
export const getUserJobs = async (req, res, next) => {
  try {
    const { status, jobType, page = 1, limit = 20 } = req.query;

    const query = { user: req.user.id };
    if (status) query.status = status;
    if (jobType) query.jobType = jobType;

    const jobs = await AIJob.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('product', 'name');

    const count = await AIJob.countDocuments(query);

    res.status(200).json({
      success: true,
      jobs,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    next(error);
  }
};

// Background job processor
async function processAIJob(jobId) {
  try {
    const job = await AIJob.findById(jobId);
    if (!job) return;

    // Update status to processing
    job.status = 'processing';
    job.startedAt = new Date();
    await job.save();

    // Call AI service
    const result = await callAIService(job.aiServiceEndpoint, {
      jobId: job._id,
      inputData: job.inputData
    });

    // Update job with results
    job.status = 'completed';
    job.progress = 100;
    job.completedAt = new Date();
    job.outputData = {
      resultUrl: result.url,
      metadata: result.metadata
    };
    job.processingTime = job.completedAt - job.startedAt;
    await job.save();

    // Create asset record
    if (job.product) {
      await Asset.create({
        user: job.user,
        product: job.product,
        aiJob: job._id,
        name: `${job.jobType}-${Date.now()}`,
        type: result.type || 'image',
        format: result.format || 'png',
        url: result.url,
        size: result.size || 0,
        metadata: {
          aiGenerated: true,
          aiModel: job.jobType,
          processingParams: job.inputData.parameters
        }
      });

      // Update product with processed asset
      await Product.findByIdAndUpdate(job.product, {
        $push: {
          processedAssets: {
            type: job.jobType,
            url: result.url,
            metadata: result.metadata,
            createdAt: new Date()
          }
        }
      });
    }
  } catch (error) {
    // Update job with error
    await AIJob.findByIdAndUpdate(jobId, {
      status: 'failed',
      error: {
        message: error.message,
        timestamp: new Date()
      }
    });
  }
}
