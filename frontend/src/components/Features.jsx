import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProducts } from '../api';
import './Features.css';

const Features = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
    };
    loadProducts();
  }, []);

  return (
    <section className="features section-padding" id="menu">
      <div className="container text-center">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">
          Experience the finest baking tradition with our carefully crafted selections, made fresh daily with passion and the highest quality ingredients.
        </p>
        
        <div className="features-grid">
          {products.slice(0, 3).map((product) => (
            <div className="feature-card" key={product.id}>
              <div className="feature-img-wrapper">
                <img src={product.image_url} alt={product.title} className="feature-img" />
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{product.title}</h3>
                <p className="feature-desc">{product.description}</p>
                <button className="btn-primary feature-btn" onClick={() => navigate('/menu')}>View Bakery</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
