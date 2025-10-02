import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartSummary.css';

const CartSummary = () => {
  const { items, total, loading } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-summary empty">
        <h3>Tu carrito está vacío</h3>
        <p>Agrega algunos productos para continuar</p>
        <Link to="/products" className="continue-shopping">
          Continuar Comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-summary">
      <h3>Resumen del Pedido</h3>
      
      <div className="summary-details">
        <div className="summary-row">
          <span>Productos ({items.reduce((sum, item) => sum + item.quantity, 0)})</span>
          <span>${total.toFixed(2)}</span>
        </div>
        
        <div className="summary-row">
          <span>Envío</span>
          <span>Gratis</span>
        </div>
        
        <div className="summary-row total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
      
      <Link 
        to="/checkout" 
        className="checkout-btn"
        disabled={loading}
      >
        Proceder al Pago
      </Link>
      
      <Link to="/products" className="continue-shopping">
        Continuar Comprando
      </Link>
    </div>
  );
};

export default CartSummary;