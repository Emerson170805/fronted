import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Artesanías Tradicionales</h3>
            <p>Productos únicos hechos a mano por artesanos locales con tradición y calidad.</p>
          </div>
          
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><Link to="/products">Todos los Productos</Link></li>
              <li><Link to="/about">Sobre Nosotros</Link></li>
              <li><Link to="/contact">Contacto</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Categorías</h4>
            <ul>
              <li><Link to="/products?category=1">Cerámica</Link></li>
              <li><Link to="/products?category=2">Textiles</Link></li>
              <li><Link to="/products?category=3">Madera</Link></li>
              <li><Link to="/products?category=4">Joyería</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📧 info@artesanias.com</p>
            <p>📞 +1 234 567 890</p>
            <p>📍 Dirección: Calle Artesanos 123</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Artesanías Tradicionales. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;