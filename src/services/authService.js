import { http } from './api';

export const authService = {
  // Registro de usuario
  async register(userData) {
    try {
      const response = await http.post('/api/auth/register', userData);
      
      if (response.data.success && response.data.data.token) {
        localStorage.setItem('auth_token', response.data.data.token);
        localStorage.setItem('user_data', JSON.stringify(response.data.data.customer));
      }
      
      return response.data;
    } catch (error) {
      console.error('Error registering:', error);
      throw new Error(error.response?.data?.message || 'Error en el registro');
    }
  },

  // Login de usuario
  async login(credentials) {
    try {
      const response = await http.post('/api/auth/login', credentials);
      
      if (response.data.success && response.data.data.token) {
        localStorage.setItem('auth_token', response.data.data.token);
        localStorage.setItem('user_data', JSON.stringify(response.data.data.customer));
      }
      
      return response.data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw new Error(error.response?.data?.message || 'Error en el login');
    }
  },

  // Logout
  async logout() {
    try {
      const response = await http.post('/api/auth/logout');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      return response.data;
    } catch (error) {
      console.error('Error logging out:', error);
      // Limpiar localStorage incluso si hay error
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      throw new Error('Error al cerrar sesión');
    }
  },

  // Obtener perfil
  async getProfile() {
    try {
      const response = await http.get('/api/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw new Error(error.response?.data?.message || 'No se pudo cargar el perfil');
    }
  },

  // Actualizar perfil
  async updateProfile(userData) {
    try {
      const response = await http.put('/api/auth/profile', userData);
      
      if (response.data.success) {
        localStorage.setItem('user_data', JSON.stringify(response.data.data));
      }
      
      return response.data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw new Error(error.response?.data?.message || 'No se pudo actualizar el perfil');
    }
  },

  // Verificar autenticación
  isAuthenticated() {
    return !!localStorage.getItem('auth_token');
  },

  // Obtener datos del usuario
  getUserData() {
    const userData = localStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  },

  // Obtener token
  getToken() {
    return localStorage.getItem('auth_token');
  }
};