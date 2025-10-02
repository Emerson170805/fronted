import React from 'react';
import './ProductFilter.css';

const ProductFilter = ({ 
  categories, 
  filters, 
  onFilterChange, 
  onClearFilters, 
  activeFiltersCount 
}) => {
  const handleCategoryChange = (categoryId) => {
    onFilterChange({ category_id: categoryId });
  };

  const handlePriceChange = (field, value) => {
    onFilterChange({ [field]: value });
  };

  const handleClearFilters = () => {
    onClearFilters();
  };

  return (
    <div className="product-filter">
      <div className="filter-header">
        <h3>Filtros</h3>
        {activeFiltersCount > 0 && (
          <button 
            className="clear-filters-btn"
            onClick={handleClearFilters}
          >
            Limpiar ({activeFiltersCount})
          </button>
        )}
      </div>

      {/* Filtro por Categoría */}
      <div className="filter-section">
        <h4>Categorías</h4>
        <div className="filter-options">
          <label className="filter-option">
            <input
              type="radio"
              name="category"
              value=""
              checked={!filters.category_id}
              onChange={() => handleCategoryChange('')}
            />
            <span>Todas las categorías</span>
          </label>
          {categories.map(category => (
            <label key={category.id} className="filter-option">
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={filters.category_id === category.id.toString()}
                onChange={() => handleCategoryChange(category.id)}
              />
              <span>{category.name} ({category.product_count || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Filtro por Precio */}
      <div className="filter-section">
        <h4>Precio</h4>
        <div className="price-filters">
          <div className="price-input-group">
            <label>Mínimo</label>
            <input
              type="number"
              placeholder="0"
              value={filters.min_price}
              onChange={(e) => handlePriceChange('min_price', e.target.value)}
              min="0"
            />
          </div>
          <div className="price-input-group">
            <label>Máximo</label>
            <input
              type="number"
              placeholder="1000"
              value={filters.max_price}
              onChange={(e) => handlePriceChange('max_price', e.target.value)}
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Filtro por Disponibilidad */}
      <div className="filter-section">
        <h4>Disponibilidad</h4>
        <div className="filter-options">
          <label className="filter-option">
            <input
              type="checkbox"
              checked={filters.in_stock === 'true'}
              onChange={(e) => onFilterChange({ 
                in_stock: e.target.checked ? 'true' : '' 
              })}
            />
            <span>Solo disponibles</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;