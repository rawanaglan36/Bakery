import React from 'react';
import { useNavigate } from 'react-router-dom';
import './VisitUs.css';

const VisitUs = () => {
  const navigate = useNavigate();
  return (
    <section className="visit-us section-padding" id="about">
      <div className="container">
        <div className="visit-us-content">
          <div className="visit-us-text">
            <h2 className="section-title">Visit Us Today</h2>
            <p className="visit-us-desc">
              Discover a world of sweet and savory delights. Our bakery is a place where tradition meets innovation, creating pastries that bring joy to your every day. We source the finest ingredients locally to ensure every bite is perfect.
            </p>
            <p className="visit-us-desc">
              Whether you're looking for a quick morning croissant or a custom cake for your special event, our team of passionate bakers is ready to serve you with a smile.
            </p>
            <button className="btn-primary visit-btn" onClick={() => navigate('/menu')}>Visit Us Today</button>
          </div>
          
          <div className="visit-us-gallery">
            <div className="gallery-item large">
              <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Assorted breads" />
            </div>
            <div className="gallery-grid">
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Croissant" />
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Pastry" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitUs;
