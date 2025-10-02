import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsService } from '../services';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, loading: cartLoading } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const productData = await productsService.getProductById(id);
      setProduct(productData.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity, product);
      // Podrías mostrar una notificación de éxito aquí
      alert('Producto agregado al carrito');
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

  if (error || !product) {
    return (
      <div className="product-not-found">
        <div className="container">
          <h2>Producto no encontrado</h2>
          <p>{error || 'El producto que buscas no existe.'}</p>
          <Link to="/products" className="btn btn-primary">
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-detail-content">
          <div className="product-images">
            <img 
              src={product.image_url || '/images/placeholder-product.jpg'} 
              alt={product.name}
              className="main-image"
              onError={(e) => {
                e.target.src = '/images/placeholder-product.jpg';
              }}
            />
          </div>
          
          <div className="product-info">
            <nav className="breadcrumb">
              <Link to="/">Inicio</Link> / 
              <Link to="/products">Productos</Link> / 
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
    </div>
  );
};

export default ProductDetail;