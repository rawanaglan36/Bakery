import React, { useState } from 'react';
import { createOrder } from '../api';
import './Order.css';

const Order = () => {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await createOrder(formData);
      setStatus('success');
      setFormData({ customer_name: '', customer_email: '' });
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to place order. Please try again.');
    }
  };

  return (
    <div className="order-page section-padding">
      <div className="container">
        <div className="order-form-container">
          <h2 className="section-title text-center">Place an Order</h2>
          <p className="section-subtitle text-center">
            Ready to taste our delicious baked goods? Leave your details below and we will contact you to finalize your custom order!
          </p>

          {status === 'success' ? (
            <div className="success-message">
              <h3>Thank you for your order!</h3>
              <p>We have received your details and will contact you shortly.</p>
              <button className="btn-primary" onClick={() => setStatus('idle')}>Place Another Order</button>
            </div>
          ) : (
            <form className="order-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="customer_name">Full Name</label>
                <input
                  type="text"
                  id="customer_name"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="customer_email">Email Address</label>
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              {status === 'error' && <p className="error-message">{errorMessage}</p>}

              <button 
                type="submit" 
                className="btn-primary submit-btn"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Submitting...' : 'Submit Order'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Order;
