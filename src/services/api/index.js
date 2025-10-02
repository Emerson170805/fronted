import axiosInstance from './axiosConfig';
import { setupInterceptors, getSessionId } from './interceptors';

// Configurar interceptores
setupInterceptors();

export const api = axiosInstance;

// Métodos HTTP helpers
export const http = {
  get: (url, config = {}) => api.get(url, config),
  post: (url, data, config = {}) => api.post(url, data, config),
  put: (url, data, config = {}) => api.put(url, data, config),
  patch: (url, data, config = {}) => api.patch(url, data, config),
  delete: (url, config = {}) => api.delete(url, config),
};

export { getSessionId };
export default api;