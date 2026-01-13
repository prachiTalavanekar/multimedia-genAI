import api from './api';

export const analyticsService = {
  // Get dashboard analytics
  getDashboard: async () => {
    const response = await api.get('/analytics/dashboard');
    return response.dashboard;
  },

  // Get product analytics
  getProductAnalytics: async (productId) => {
    const response = await api.get(`/analytics/product/${productId}`);
    return response;
  },

  // Create analytics record
  createAnalytics: async (analyticsData) => {
    const response = await api.post('/analytics', analyticsData);
    return response.analytics;
  }
};
