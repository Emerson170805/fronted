import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsService, categoriesService } from '../services';
import ProductList from '../components/products/ProductList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SearchBar from '../components/common/SearchBar';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      const [productsData, categoriesData] = await Promise.all([
        productsService.getFeaturedProducts(),
        categoriesService.getAllCategories()
      ]);
      
      setFeaturedProducts(productsData.data || []);
      setCategories(categoriesData.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Cargando tienda..." />;
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Artesanías Tradicionales</h1>
            <p>Descubre productos únicos hechos a mano con amor y tradición</p>
            <SearchBar placeholder="Buscar artesanías..." />
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Ver Todos los Productos
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Conoce Nuestra Historia
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Categorías</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link 
                key={category.id} 
                to={`/products?category=${category.id}`}
                className="category-card"
              >
                <div className="category-image">
                  <img 
                    src={category.image_url || '/images/placeholder-category.jpg'} 
                    alt={category.name}
                  />
                </div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="product-count">
                  {category.product_count || 0} productos
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>Productos Destacados</h2>
          <ProductList 
            products={featuredProducts} 
            loading={false}
            error={error}
          />
          <div className="view-all-container">
            <Link to="/products" className="btn btn-outline">
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Envío Gratis</h3>
              <p>En compras mayores a $50</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <h3>Pago Seguro</h3>
              <p>Transacciones protegidas</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎁</div>
              <h3>Productos Únicos</h3>
              <p>Hechos a mano y originales</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💝</div>
              <h3>Regalos Perfectos</h3>
              <p>Ideales para ocasiones especiales</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;