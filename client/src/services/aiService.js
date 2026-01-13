import api from './api';

export const aiService = {
  // Enhance image
  enhanceImage: async (productId, imageUrl, enhancementType) => {
    const response = await api.post('/ai/enhance-image', {
      productId,
      imageUrl,
      enhancementType
    });
    return response;
  },

  // Generate background
  generateBackground: async (productId, imageUrl, backgroundStyle, prompt) => {
    const response = await api.post('/ai/generate-background', {
      productId,
      imageUrl,
      backgroundStyle,
      prompt
    });
    return response;
  },

  // Text to image
  textToImage: async (productId, prompt, style, dimensions) => {
    const response = await api.post('/ai/text-to-image', {
      productId,
      prompt,
      style,
      dimensions
    });
    return response;
  },

  // Image to video
  imageToVideo: async (productId, imageUrl, duration, animationType) => {
    const response = await api.post('/ai/image-to-video', {
      productId,
      imageUrl,
      duration,
      animationType
    });
    return response;
  },

  // Text to video
  textToVideo: async (productId, prompt, duration, style) => {
    const response = await api.post('/ai/text-to-video', {
      productId,
      prompt,
      duration,
      style
    });
    return response;
  },

  // Generate 3D model
  generate3D: async (productId, imageUrl, modelType) => {
    const response = await api.post('/ai/generate-3d', {
      productId,
      imageUrl,
      modelType
    });
    return response;
  },

  // Predict performance
  predictPerformance: async (productId, assetUrl, platform, targetAudience) => {
    const response = await api.post('/ai/predict-performance', {
      productId,
      assetUrl,
      platform,
      targetAudience
    });
    return response;
  },

  // Get job status
  getJobStatus: async (jobId) => {
    const response = await api.get(`/ai/jobs/${jobId}`);
    return response.job;
  },

  // Get all user jobs
  getUserJobs: async (params = {}) => {
    const response = await api.get('/ai/jobs', { params });
    return response;
  }
};
