import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = ({ onCartClick, onContactClick }) => {
  const { getCartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleContactClick = (e) => {
    e.preventDefault();
    if (onContactClick) {
      onContactClick();
    }
    setIsMobileMenuOpen(false);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleProductsClick = (e) => {
    e.preventDefault();
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={handleHomeClick} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">✨</span>
          <span className="logo-text">Dexolt</span>
        </div>
        
        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={handleHomeClick}>Home</a>
          <a href="#products" onClick={handleProductsClick}>Products</a>
          <a href="#contact" onClick={handleContactClick}>Contact</a>
          <div className="cart-icon" onClick={onCartClick}>
            🛒
            {getCartCount() > 0 && (
              <span className="cart-count">{getCartCount()}</span>
            )}
          </div>
        </div>
        
        <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          ☰
        </div>
      </div>
    </nav>
  );
};

export default Navbar;