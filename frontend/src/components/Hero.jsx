import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text-box">
          <p className="hero-subtitle">M O R N I N G   B R E A K F A S T</p>
          <h2 className="hero-title">Freshly Baked,<br/>Just for You!</h2>
          <p className="hero-description">
            Experience the delightful aroma and exquisite taste of our handcrafted pastries, baked fresh every morning with love and premium ingredients.
          </p>
          <button className="btn-primary hero-btn" onClick={() => navigate('/order')}>Order Now</button>
        </div>
      </div>
      
      {/* Decorative images to match the design */}
      <div className="hero-images">
        <img src="https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Croissant" className="hero-img img-1" />
        <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Pastry" className="hero-img img-2" />
        <img src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Sweet Pastry" className="hero-img img-3" />
      </div>
    </section>
  );
};

export default Hero;
