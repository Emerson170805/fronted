import axiosInstance from './axiosConfig';

// Generar session ID único para el carrito
const generateSessionId = () => {
  let sessionId = localStorage.getItem('cart_session_id');
  if (!sessionId) {
    sessionId = 'cart_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('cart_session_id', sessionId);
  }
  return sessionId;
};

// Interceptor para requests
axiosInstance.interceptors.request.use(
  (config) => {
    // Agregar token de autenticación si existe
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Agregar session ID para el carrito
    const sessionId = generateSessionId();
    config.headers['X-Session-ID'] = sessionId;

    // Log para desarrollo
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔄 API Call: ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
axiosInstance.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ API Success: ${response.config.url}`, response.data);
    }
    return response;
  },
  (error) => {
    if (process.env.NODE_ENV === 'development') {
      console.error(`❌ API Error: ${error.config?.url}`, error.response?.data || error.message);
    }

    // Manejo de errores específicos
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }

    if (error.response?.status === 500) {
      console.error('Error del servidor PHP:', error.response.data);
    }

    return Promise.reject(error);
  }
);

export const setupInterceptors = () => {
  // Interceptores ya configurados
};

export const getSessionId = () => {
  return localStorage.getItem('cart_session_id') || generateSessionId();
};