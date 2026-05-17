import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="top-bar">
        <div className="container top-bar-inner">
          <p className="top-bar-text">Dolce Caffe Shop Dolce Caffe</p>
          <div className="top-bar-right">
            <span className="contact-info">Free Delivery 50$</span>
            <span className="contact-info">Mon-Sat 8am-9pm</span>
            <div className="social-icons">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">IG</a>
            </div>
          </div>
        </div>
      </div>
      
      <nav className="navbar container">
        <div className="logo-container">
          <Link to="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="logo">BAKERY</h1>
            <span className="logo-subtitle">ESTABLISHED 1994</span>
          </Link>
        </div>
        
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/#about">About</Link></li>
          <li><Link to="/#contact">Contact Us</Link></li>
        </ul>
        
        <button className="btn-primary order-btn" onClick={() => navigate('/order')}>Order Now</button>
      </nav>
    </header>
  );
};

export default Navbar;
