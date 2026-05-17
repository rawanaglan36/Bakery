import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';
import './Menu.css';

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  return (
    <div className="menu-page section-padding">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Our Menu</h2>
          <p className="section-subtitle">
            Explore our full selection of freshly baked goods, made with love and the finest ingredients.
          </p>
        </div>

        {loading ? (
          <p className="text-center">Loading our delicious menu...</p>
        ) : (
          <div className="menu-grid">
            {products.map((product) => (
              <div className="menu-card" key={product.id}>
                <div className="menu-img-wrapper">
                  <img src={product.image_url} alt={product.title} className="menu-img" />
                </div>
                <div className="menu-content">
                  <div className="menu-header">
                    <h3 className="menu-title">{product.title}</h3>
                    <span className="menu-price">${product.price.toFixed(2)}</span>
                  </div>
                  <p className="menu-desc">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
