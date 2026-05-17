import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        <div className="footer-section">
          <h3 className="footer-title">BAKERY</h3>
          <p className="footer-desc">
            Baking sweet memories since 1994. Quality ingredients and passionate bakers making your day brighter.
          </p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Contact Info</h4>
          <ul className="footer-links">
            <li>123 Bakery Street, NY 10001</li>
            <li>hello@dolcecaffe.com</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Opening Hours</h4>
          <ul className="footer-links">
            <li>Monday - Friday: 7am - 8pm</li>
            <li>Saturday: 8am - 9pm</li>
            <li>Sunday: 8am - 6pm</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Dolce Caffe Bakery. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
