import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  // Fallback icon if image fails to load
  const fallbackIcon = product.icon || '🛍️';

  return (
    <>
      <div 
        className={`product-card ${isHovered ? 'hovered' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="product-image">
          {product.imageUrl && !imageError ? (
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="product-img"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="image-icon">{fallbackIcon}</div>
          )}
          {product.inStock && <span className="stock-badge">In Stock</span>}
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <div className="product-price">₹{product.price}</div>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <span>Add to Cart</span>
            <span className="btn-icon">+</span>
          </button>
        </div>
      </div>
      
      {showToast && (
        <div className="product-toast">
          ✨ {product.name} added to cart!
        </div>
      )}
    </>
  );
};

export default ProductCard;