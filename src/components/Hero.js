import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-icon">✨</span>
          Dexlot Premium Quality
        </div>
        <h1 className="hero-title">
          Professional Grade 
          <span className="gradient-text"> Dexlot Enterprices</span>
        </h1>
        <p className="hero-subtitle">
          Transform your cleaning experience with Dexlot's eco-friendly, powerful formulas
        </p>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">15+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat">
            <div className="stat-number">5000+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
        <button className="cta-button" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
          Shop Now 🛒
        </button>
      </div>
      <div className="hero-decoration">
        <div className="floating-icon">✨</div>
        <div className="floating-icon">🧹</div>
        <div className="floating-icon">🧴</div>
      </div>
    </section>
  );
};

export default Hero;