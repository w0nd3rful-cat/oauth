import axios from 'axios';
import { User } from '../types/auth';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important: sends cookies with requests
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  // Get current authenticated user
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await api.get<User>('/api/auth/me');
      return response.data;
    } catch (error) {
      // User not authenticated
      return null;
    }
  },

  // Initiate Google Sign In by redirecting to backend
  initiateGoogleLogin: () => {
    window.location.href = `${API_URL}/api/auth/google`;
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      await api.post('/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    }
  },
};

export default api;
