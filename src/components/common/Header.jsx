import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Navbar from './Navbar';
import './Header.css';

const Header = () => {
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, user } = useAuth();
  const cartItemsCount = getCartItemsCount();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>Artesanías Tradicionales</h1>
          </Link>
          
          <Navbar />
          
          <div className="header-actions">
            {isAuthenticated ? (
              <div className="user-menu">
                <Link to="/profile" className="user-greeting">
                  Hola, {user?.first_name || 'Usuario'}
                </Link>
                <Link to="/orders" className="orders-link">
                  Mis Pedidos
                </Link>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="login-link">Iniciar Sesión</Link>
                <Link to="/register" className="register-link">Registrarse</Link>
              </div>
            )}
            
            <Link to="/cart" className="cart-icon">
              🛒
              {cartItemsCount > 0 && (
                <span className="cart-count">{cartItemsCount}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;