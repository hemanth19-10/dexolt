import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CheckoutModal.css';

const CheckoutModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart, getCartTotal, clearCart, addOrder } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const order = {
      id: Date.now(),
      customer: formData,
      items: [...cart],
      total: getCartTotal(),
      date: new Date().toISOString(),
      status: 'pending'
    };
    
    addOrder(order);
    clearCart();
    setIsOpen(false);
    
    alert(`🎉 Order placed successfully!\n\nOrder ID: ${order.id}\nTotal: ₹${order.total}\n\nWe'll contact you shortly.`);
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      payment: 'Cash on Delivery'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Complete Your Order</h2>
          <button className="modal-close" onClick={() => setIsOpen(false)}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>
          
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>
          
          <div className="form-group">
            <label>Delivery Address *</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Enter your complete address"
            ></textarea>
          </div>
          
          <div className="form-group">
            <label>Payment Method</label>
            <select name="payment" value={formData.payment} onChange={handleChange}>
              <option>Cash on Delivery</option>
              <option>UPI (Google Pay/PhonePe)</option>
              <option>Bank Transfer</option>
              <option>Card on Delivery</option>
            </select>
          </div>
          
          <div className="order-summary">
            <h3>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x{item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <span>₹{getCartTotal()}</span>
            </div>
          </div>
          
          <button type="submit" className="submit-order">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;