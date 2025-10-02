// Exportar todos los servicios
export * from './productsService';
export * from './categoriesService';
export * from './cartService';
export * from './ordersService';
export * from './authService';

// Exportar API config
export { http, api } from './api';

// Exportar función getSessionId desde cartService
export { cartService } from './cartService';