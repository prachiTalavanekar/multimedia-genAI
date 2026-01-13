import api from './api';

export const assetService = {
  // Get all assets
  getAssets: async (params = {}) => {
    const response = await api.get('/assets', { params });
    return response;
  },

  // Get single asset
  getAsset: async (id) => {
    const response = await api.get(`/assets/${id}`);
    return response.asset;
  },

  // Update asset
  updateAsset: async (id, assetData) => {
    const response = await api.put(`/assets/${id}`, assetData);
    return response.asset;
  },

  // Delete asset
  deleteAsset: async (id) => {
    const response = await api.delete(`/assets/${id}`);
    return response;
  },

  // Download asset
  downloadAsset: async (id) => {
    const response = await api.get(`/assets/${id}/download`);
    return response;
  }
};
