import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await addToCart(product.id, 1);
      // Podrías agregar una notificación aquí
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img 
            src={product.image_url || '/images/placeholder-product.jpg'} 
            alt={product.name}
            onError={(e) => {
              e.target.src = '/images/placeholder-product.jpg';
            }}
          />
          {product.stock_quantity === 0 && (
            <div className="out-of-stock-badge">Agotado</div>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category_name}</p>
          <p className="product-description">
            {product.description?.substring(0, 100)}...
          </p>
          <div className="product-price">${product.price}</div>
          
          <div className="product-stock">
            {product.stock_quantity > 0 ? (
              <span className="in-stock">{product.stock_quantity} disponibles</span>
            ) : (
              <span className="out-of-stock">Sin stock</span>
            )}
          </div>
        </div>
      </Link>
      
      <button
        className={`add-to-cart-btn ${product.stock_quantity === 0 ? 'disabled' : ''}`}
        onClick={handleAddToCart}
        disabled={product.stock_quantity === 0 || loading}
      >
        {loading ? 'Agregando...' : product.stock_quantity === 0 ? 'Agotado' : 'Agregar al Carrito'}
      </button>
    </div>
  );
};

export default ProductCard;