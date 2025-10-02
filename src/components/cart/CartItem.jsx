import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart, loading } = useCart();

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity === 0) {
      await removeFromCart(item.id);
    } else {
      await updateCartItem(item.id, newQuantity);
    }
  };

  const handleRemove = async () => {
    await removeFromCart(item.id);
  };

  const totalPrice = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div className="item-image">
        <Link to={`/product/${item.product_id}`}>
          <img 
            src={item.image_url || '/images/placeholder-product.jpg'} 
            alt={item.name}
          />
        </Link>
      </div>
      
      <div className="item-details">
        <Link to={`/product/${item.product_id}`} className="item-name">
          {item.name}
        </Link>
        <div className="item-price">${item.price}</div>
        
        <div className="stock-info">
          {item.stock_quantity > 0 ? (
            <span className="in-stock">{item.stock_quantity} disponibles</span>
          ) : (
            <span className="out-of-stock">Agotado</span>
          )}
        </div>
      </div>
      
      <div className="item-controls">
        <div className="quantity-controls">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1 || loading}
          >
            -
          </button>
          <span className="quantity">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= item.stock_quantity || loading}
          >
            +
          </button>
        </div>
        
        <div className="item-total">${totalPrice.toFixed(2)}</div>
        
        <button
          className="remove-btn"
          onClick={handleRemove}
          disabled={loading}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default CartItem;