import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <Link to="/" className={isActive('/')}>
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/products" className={isActive('/products')}>
            Productos
          </Link>
        </li>
        <li>
          <Link to="/about" className={isActive('/about')}>
            Nosotros
          </Link>
        </li>
        <li>
          <Link to="/contact" className={isActive('/contact')}>
            Contacto
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;