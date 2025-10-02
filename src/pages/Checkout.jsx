import React from 'react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>
        <p>Página de checkout en construcción...</p>
        <Link to="/cart" className="btn btn-primary">
          Volver al Carrito
        </Link>
      </div>
    </div>
  );
};

export default Checkout;