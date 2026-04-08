import React from 'react';
import { useCart } from '../context/CartContext';
import './CartSidebar.css';

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Format the message for WhatsApp (without prompts)
    let message = "🛍️ *NEW ORDER - DEXOLT* 🛍️\n\n";
    message += "━━━━━━━━━━━━━━━━━━━━━\n";
    message += "*ORDER ITEMS*\n";
    message += "━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Quantity: ${item.quantity}\n`;
      message += `   Price: ₹${item.price}\n`;
      message += `   Subtotal: ₹${item.price * item.quantity}\n\n`;
    });
    
    message += "━━━━━━━━━━━━━━━━━━━━━\n";
    message += `💰 *TOTAL AMOUNT: ₹${getCartTotal()}*\n`;
    message += "━━━━━━━━━━━━━━━━━━━━━\n\n";
    
    message += "⏰ *Delivery Time:* 24-48 hours\n";
    message += "💳 *Payment:* Cash on Delivery\n\n";
    message += "_Thank you for choosing Dexolt!_\n";
    message += "✨ *Premium Cleaning Solutions* ✨";
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Your business WhatsApp number
    const businessWhatsApp = "919456656789"; // Replace with your number
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${businessWhatsApp}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Clear cart and close sidebar
    clearCart();
    onClose();
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={onClose}>×</button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty</p>
              <button className="continue-shopping" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.name}</div>
                  <div className="cart-item-price">₹{item.price}</div>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <button className="remove-item" onClick={() => removeFromCart(item.id)}>🗑️</button>
                </div>
              </div>
            ))
          )}
        </div>
        
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>₹{getCartTotal()}</span>
            </div>
            <button className="whatsapp-order-btn" onClick={handleWhatsAppOrder}>
              💬 Order via WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;