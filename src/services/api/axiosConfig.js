import axios from 'axios';

// Configuración base de la API - Para Create React App usa process.env
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost/artesania-app/backend/public';

// Crear instancia de axios configurada
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 15000,
  withCredentials: false,
});

export default axiosInstance;