import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsService, categoriesService } from '../services';
import ProductList from '../components/products/ProductList';
import ProductFilter from '../components/products/ProductFilter';
import SearchBar from '../components/common/SearchBar';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category_id: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    min_price: '',
    max_price: ''
  });

  // Usar useCallback para memoizar la función y evitar dependencias cíclicas
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const productsData = await productsService.getAllProducts(filters);
      setProducts(productsData.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]); // Dependencia: filters

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]); // Ahora loadProducts es estable gracias a useCallback

  const loadCategories = async () => {
    try {
      const categoriesData = await categoriesService.getAllCategories();
      setCategories(categoriesData.data || []);
    } catch (err) {
      console.error('Error loading categories:', err);
    }
  };

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
    updateURL({ search: searchTerm });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    updateURL(newFilters);
  };

  const updateURL = (params) => {
    const newParams = new URLSearchParams(searchParams);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setFilters({
      category_id: '',
      search: '',
      min_price: '',
      max_price: ''
    });
    setSearchParams({});
  };

  const activeFiltersCount = Object.values(filters).filter(val => val !== '').length;

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>Nuestros Productos</h1>
          <p>Descubre nuestra colección de artesanías únicas</p>
        </div>

        <div className="products-content">
          {/* Sidebar con filtros */}
          <aside className="products-sidebar">
            <ProductFilter
              categories={categories}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
              activeFiltersCount={activeFiltersCount}
            />
          </aside>

          {/* Contenido principal */}
          <main className="products-main">
            <div className="products-toolbar">
              <SearchBar 
                onSearch={handleSearch}
                placeholder="Buscar en productos..."
              />
              
              <div className="products-meta">
                <span className="products-count">
                  {loading ? 'Cargando...' : `${products.length} producto${products.length !== 1 ? 's' : ''} encontrado${products.length !== 1 ? 's' : ''}`}
                </span>
              </div>
            </div>

            <ProductList 
              products={products}
              loading={loading}
              error={error}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;