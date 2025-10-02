import { http } from './api';

// Función auxiliar para obtener session ID
const getSessionId = () => {
  let sessionId = localStorage.getItem('cart_session_id');
  if (!sessionId) {
    sessionId = 'cart_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('cart_session_id', sessionId);
  }
  return sessionId;
};

export const cartService = {
  // Obtener carrito
  async getCart() {
    try {
      const response = await http.get('/api/cart');
      return response.data;
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw new Error(error.response?.data?.message || 'No se pudo cargar el carrito');
    }
  },

  // Agregar producto al carrito
  async addToCart(productId, quantity = 1) {
    try {
      const response = await http.post('/api/cart/add', {
        product_id: productId,
        quantity: quantity
      });
      return response.data;
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw new Error(error.response?.data?.message || 'No se pudo agregar el producto al carrito');
    }
  },

  // Actualizar cantidad en carrito
  async updateCartItem(itemId, quantity) {
    try {
      const response = await http.put('/api/cart/update', {
        item_id: itemId,
        quantity: quantity
      });
      return response.data;
    } catch (error) {
      console.error('Error updating cart item:', error);
      throw new Error(error.response?.data?.message || 'No se pudo actualizar el carrito');
    }
  },

  // Eliminar item del carrito
  async removeFromCart(itemId) {
    try {
      const response = await http.delete(`/api/cart/remove/${itemId}`);
      return response.data;
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw new Error(error.response?.data?.message || 'No se pudo eliminar el producto del carrito');
    }
  },

  // Limpiar carrito
  async clearCart() {
    try {
      const response = await http.delete('/api/cart/clear');
      return response.data;
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw new Error(error.response?.data?.message || 'No se pudo limpiar el carrito');
    }
  },

  // Obtener session ID
  getSessionId
};