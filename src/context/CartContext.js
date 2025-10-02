import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartService } from '../services';

// Crear Context
const CartContext = createContext();

// Reducer para manejar el estado del carrito
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
        error: action.payload ? state.error : null // Limpiar error cuando empieza loading
      };

    case 'SET_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case 'LOAD_CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        items: action.payload.items || [],
        cart: action.payload.cart || null,
        total: action.payload.total || 0,
        lastUpdated: new Date().toISOString()
      };

    case 'ADD_TO_CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        lastUpdated: new Date().toISOString()
      };

    case 'UPDATE_CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        lastUpdated: new Date().toISOString()
      };

    case 'REMOVE_FROM_CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        lastUpdated: new Date().toISOString()
      };

    case 'CLEAR_CART_SUCCESS':
      return {
        ...state,
        loading: false,
        error: null,
        items: [],
        total: 0,
        lastUpdated: new Date().toISOString()
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };

    case 'UPDATE_CART_ITEM_QUANTITY':
      // Actualización optimista local
      const updatedItems = state.items.map(item =>
        item.id === action.payload.itemId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      
      const newTotal = updatedItems.reduce(
        (total, item) => total + (item.price * item.quantity), 
        0
      );

      return {
        ...state,
        items: updatedItems,
        total: newTotal
      };

    case 'ADD_CART_ITEM_LOCAL':
      // Agregar item localmente (optimistic update)
      const existingItemIndex = state.items.findIndex(
        item => item.product_id === action.payload.productId
      );

      let newItems;
      if (existingItemIndex !== -1) {
        // Si ya existe, incrementar cantidad
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        // Si no existe, agregar nuevo item
        newItems = [
          ...state.items,
          {
            id: `temp-${Date.now()}`,
            product_id: action.payload.productId,
            name: action.payload.name,
            price: action.payload.price,
            image_url: action.payload.image_url,
            quantity: action.payload.quantity,
            stock_quantity: action.payload.stock_quantity,
            isTemp: true
          }
        ];
      }

      const localTotal = newItems.reduce(
        (total, item) => total + (item.price * item.quantity), 
        0
      );

      return {
        ...state,
        items: newItems,
        total: localTotal
      };

    case 'REMOVE_CART_ITEM_LOCAL':
      // Remover item localmente (optimistic update)
      const filteredItems = state.items.filter(
        item => item.id !== action.payload.itemId
      );

      const removedTotal = filteredItems.reduce(
        (total, item) => total + (item.price * item.quantity), 
        0
      );

      return {
        ...state,
        items: filteredItems,
        total: removedTotal
      };

    default:
      return state;
  }
};

// Estado inicial
const initialState = {
  items: [],
  cart: null,
  total: 0,
  loading: false,
  error: null,
  lastUpdated: null
};

// Provider Component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Cargar carrito al inicializar el componente
  useEffect(() => {
    loadCart();
  }, []);

  // Función para cargar el carrito desde la API
  const loadCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await cartService.getCart();
      
      if (response.success) {
        dispatch({
          type: 'LOAD_CART_SUCCESS',
          payload: response.data
        });
      } else {
        throw new Error(response.message || 'Error al cargar el carrito');
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      dispatch({
        type: 'SET_ERROR',
        payload: error.message || 'No se pudo cargar el carrito'
      });
    }
  };

  // Función para agregar producto al carrito
  const addToCart = async (productId, quantity = 1, productData = null) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Si tenemos datos del producto, hacer actualización optimista
      if (productData) {
        dispatch({
          type: 'ADD_CART_ITEM_LOCAL',
          payload: {
            productId,
            quantity,
            name: productData.name,
            price: productData.price,
            image_url: productData.image_url,
            stock_quantity: productData.stock_quantity
          }
        });
      }

      const response = await cartService.addToCart(productId, quantity);
      
      if (response.success) {
        dispatch({
          type: 'ADD_TO_CART_SUCCESS',
          payload: response.data
        });
        
        return {
          success: true,
          message: response.message || 'Producto agregado al carrito',
          data: response.data
        };
      } else {
        // Si falla la API, recargar el carrito para sincronizar
        await loadCart();
        throw new Error(response.message || 'Error al agregar al carrito');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      
      // Recargar carrito para sincronizar estado
      await loadCart();
      
      dispatch({
        type: 'SET_ERROR',
        payload: error.message || 'No se pudo agregar el producto al carrito'
      });
      
      return {
        success: false,
        message: error.message,
        error: true
      };
    }
  };

  // Función para actualizar cantidad de un item en el carrito
  const updateCartItem = async (itemId, quantity) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Actualización optimista local
      dispatch({
        type: 'UPDATE_CART_ITEM_QUANTITY',
        payload: { itemId, quantity }
      });

      const response = await cartService.updateCartItem(itemId, quantity);
      
      if (response.success) {
        dispatch({
          type: 'UPDATE_CART_SUCCESS',
          payload: response.data
        });
        
        return {
          success: true,
          message: response.message || 'Carrito actualizado',
          data: response.data
        };
      } else {
        // Si falla, recargar carrito para sincronizar
        await loadCart();
        throw new Error(response.message || 'Error al actualizar el carrito');
      }
    } catch (error) {
      console.error('Error updating cart item:', error);
      
      // Recargar carrito para sincronizar estado
      await loadCart();
      
      dispatch({
        type: 'SET_ERROR',
        payload: error.message || 'No se pudo actualizar el carrito'
      });
      
      return {
        success: false,
        message: error.message,
        error: true
      };
    }
  };

  // Función para eliminar item del carrito
  const removeFromCart = async (itemId) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Actualización optimista local
      dispatch({
        type: 'REMOVE_CART_ITEM_LOCAL',
        payload: { itemId }
      });

      const response = await cartService.removeFromCart(itemId);
      
      if (response.success) {
        dispatch({
          type: 'REMOVE_FROM_CART_SUCCESS',
          payload: response.data
        });
        
        return {
          success: true,
          message: response.message || 'Producto eliminado del carrito',
          data: response.data
        };
      } else {
        // Si falla, recargar carrito para sincronizar
        await loadCart();
        throw new Error(response.message || 'Error al eliminar del carrito');
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      
      // Recargar carrito para sincronizar estado
      await loadCart();
      
      dispatch({
        type: 'SET_ERROR',
        payload: error.message || 'No se pudo eliminar el producto del carrito'
      });
      
      return {
        success: false,
        message: error.message,
        error: true
      };
    }
  };

  // Función para limpiar todo el carrito
  const clearCart = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const response = await cartService.clearCart();
      
      if (response.success) {
        dispatch({
          type: 'CLEAR_CART_SUCCESS',
          payload: response.data
        });
        
        return {
          success: true,
          message: response.message || 'Carrito limpiado',
          data: response.data
        };
      } else {
        throw new Error(response.message || 'Error al limpiar el carrito');
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
      
      dispatch({
        type: 'SET_ERROR',
        payload: error.message || 'No se pudo limpiar el carrito'
      });
      
      return {
        success: false,
        message: error.message,
        error: true
      };
    }
  };

  // Función para obtener el número total de items en el carrito
  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  // Función para obtener un item específico del carrito
  const getCartItem = (productId) => {
    return state.items.find(item => item.product_id === productId);
  };

  // Función para verificar si un producto está en el carrito
  const isProductInCart = (productId) => {
    return state.items.some(item => item.product_id === productId);
  };

  // Función para obtener la cantidad de un producto en el carrito
  const getProductQuantity = (productId) => {
    const item = state.items.find(item => item.product_id === productId);
    return item ? item.quantity : 0;
  };

  // Función para limpiar errores
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  // Función para forzar recarga del carrito
  const refreshCart = () => {
    return loadCart();
  };

  // Valor del contexto
  const value = {
    // Estado
    items: state.items,
    cart: state.cart,
    total: state.total,
    loading: state.loading,
    error: state.error,
    lastUpdated: state.lastUpdated,
    
    // Acciones
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    loadCart,
    refreshCart,
    clearError,
    
    // Utilidades
    getCartItemsCount,
    getCartItem,
    isProductInCart,
    getProductQuantity
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook personalizado para usar el contexto del carrito
export const useCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  
  return context;
};

// Hook para obtener solo los items del carrito
export const useCartItems = () => {
  const { items } = useCart();
  return items;
};

// Hook para obtener el total del carrito
export const useCartTotal = () => {
  const { total } = useCart();
  return total;
};

// Hook para obtener el conteo de items
export const useCartItemsCount = () => {
  const { getCartItemsCount } = useCart();
  return getCartItemsCount();
};

// Hook para verificar si un producto está en el carrito
export const useProductInCart = (productId) => {
  const { isProductInCart, getProductQuantity } = useCart();
  
  return {
    isInCart: isProductInCart(productId),
    quantity: getProductQuantity(productId)
  };
};

export default CartContext;