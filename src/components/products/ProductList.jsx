import React from 'react';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';
import './ProductList.css';

const ProductList = ({ products, loading, error }) => {
  if (loading) {
    return <LoadingSpinner text="Cargando productos..." />;
  }

  if (error) {
    return (
      <div className="error-message">
        <h3>Error al cargar productos</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="no-products">
        <h3>No se encontraron productos</h3>
        <p>Intenta con otros filtros de búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;