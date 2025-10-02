import { http } from './api';

export const categoriesService = {
  // Obtener todas las categorías
  async getAllCategories() {
    try {
      const response = await http.get('/api/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error(error.response?.data?.message || 'No se pudieron cargar las categorías');
    }
  },

  // Obtener categoría por ID
  async getCategoryById(id) {
    try {
      const response = await http.get(`/api/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching category:', error);
      throw new Error(error.response?.data?.message || 'No se pudo cargar la categoría');
    }
  }
};