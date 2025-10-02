import { http } from './api';

export const ordersService = {
  // Crear nueva orden
  async createOrder(orderData) {
    try {
      const response = await http.post('/api/orders', orderData);
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error(error.response?.data?.message || 'No se pudo crear la orden');
    }
  },

  // Obtener orden por ID
  async getOrderById(orderId) {
    try {
      const response = await http.get(`/api/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw new Error(error.response?.data?.message || 'No se pudo cargar la orden');
    }
  },

  // Obtener órdenes del cliente
  async getCustomerOrders() {
    try {
      const response = await http.get('/api/orders');
      return response.data;
    } catch (error) {
      console.error('Error fetching customer orders:', error);
      throw new Error(error.response?.data?.message || 'No se pudieron cargar las órdenes');
    }
  },

  // Actualizar estado de orden
  async updateOrderStatus(orderId, status) {
    try {
      const response = await http.put(`/api/orders/${orderId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw new Error(error.response?.data?.message || 'No se pudo actualizar el estado de la orden');
    }
  }
};