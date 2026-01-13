import api from './api';

export const authService = {
  // Register new user
  register: async (name, email, password, role = 'seller') => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      role
    });
    return response;
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password
    });
    return response;
  },

  // Get current user
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.user;
  },

  // Update profile
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData);
    return response.user;
  },

  // Update password
  updatePassword: async (currentPassword, newPassword) => {
    const response = await api.put('/auth/password', {
      currentPassword,
      newPassword
    });
    return response;
  }
};
