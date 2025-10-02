import { http } from './api';

export const productsService = {
  // Obtener todos los productos
  async getAllProducts(filters = {}) {
    try {
      const response = await http.get('/api/products', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error(error.response?.data?.message || 'No se pudieron cargar los productos');
    }
  },

  // Obtener producto por ID
  async getProductById(id) {
    try {
      const response = await http.get(`/api/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error(error.response?.data?.message || 'No se pudo cargar el producto');
    }
  },

  // Buscar productos
  async searchProducts(query, filters = {}) {
    try {
      const response = await http.get('/api/products/search', { 
        params: { q: query, ...filters } 
      });
      return response.data;
    } catch (error) {
      console.error('Error searching products:', error);
      throw new Error(error.response?.data?.message || 'Error en la búsqueda de productos');
    }
  },

  // Obtener productos destacados
  async getFeaturedProducts() {
    try {
      const response = await http.get('/api/products/featured');
      return response.data;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw new Error(error.response?.data?.message || 'No se pudieron cargar los productos destacados');
    }
  },

  // Obtener productos por categoría
  async getProductsByCategory(categoryId) {
    try {
      const response = await http.get(`/api/categories/${categoryId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching category products:', error);
      throw new Error(error.response?.data?.message || 'No se pudieron cargar los productos de la categoría');
    }
  }
};