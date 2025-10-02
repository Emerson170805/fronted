import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../common/LoadingSpinner';
import './ProductDetail.css';

const ProductDetail = ({ product, loading }) => {
  const { id } = useParams();
  const { addToCart, loading: cartLoading } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity);
      // Podrías mostrar una notificación de éxito
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock_quantity || 0)) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Cargando producto..." />;
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Producto no encontrado</h2>
        <Link to="/products" className="back-to-products">
          Volver a productos
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        <div className="product-images">
          <img 
            src={product.image_url || '/images/placeholder-product.jpg'} 
            alt={product.name}
            className="main-image"
          />
        </div>
        
        <div className="product-info">
          <nav className="breadcrumb">
            <Link to="/">Inicio</Link> / 
            <Link to="/products">Productos</Link> / 
            <Link to={`/products?category=${product.category_id}`}>
              {product.category_name}
            </Link> / 
            <span>{product.name}</span>
          </nav>
          
          <h1 className="product-title">{product.name}</h1>
          <p className="product-category">{product.category_name}</p>
          
          <div className="product-price">${product.price}</div>
          
          <div className="product-stock">
            {product.stock_quantity > 0 ? (
              <span className="in-stock">✓ En stock ({product.stock_quantity} disponibles)</span>
            ) : (
              <span className="out-of-stock">✗ Agotado</span>
            )}
          </div>
          
          <div className="product-description">
            <h3>Descripción</h3>
            <p>{product.description}</p>
          </div>
          
          {product.stock_quantity > 0 && (
            <div className="purchase-options">
              <div className="quantity-selector">
                <label>Cantidad:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock_quantity}
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button
                className="add-to-cart-btn large"
                onClick={handleAddToCart}
                disabled={cartLoading}
              >
                {cartLoading ? 'Agregando...' : `Agregar al Carrito - $${(product.price * quantity).toFixed(2)}`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;