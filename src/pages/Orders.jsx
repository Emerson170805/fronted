import React from 'react';
import { Link } from 'react-router-dom';

const Orders = () => {
  return (
    <div className="orders-page">
      <div className="container">
        <h1>Mis Pedidos</h1>
        <p>Historial de pedidos en construcción...</p>
        <Link to="/products" className="btn btn-primary">
          Seguir Comprando
        </Link>
      </div>
    </div>
  );
};

export default Orders;